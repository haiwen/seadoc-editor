import { Path } from '@seafile/slate';
import { INTERNAL_EVENT } from '../constants';
import { deleteCursor } from '../cursor/helper';
import { conflictDebug, serverDebug, stateDebug } from '../utils/debug';
import EventBus from '../utils/event-bus';
import { syncRemoteOperations, reExecRevertOperationList, revertOperationList, syncRemoteCursorLocation } from './helpers';
import SocketClient from './socket-client';

//  idle --> sending --> conflict --> idle
//       --> conflict --> idle
//       --> disconnect --> conflict --> idle
//                      --> idle
const STATE = {
  IDLE: 'idle',
  SENDING: 'sending',
  CONFLICT: 'conflict',
  DISCONNECT: 'disconnect',
  NEED_RELOAD: 'need_reload',
};

const RELOAD_ERRORS = ['load_document_content_error', 'save_operations_to_database_error', 'token_expired'];
const MAX_MERGED_TEXT_LENGTH = 4096;
const MAX_PENDING_BATCHES = 200;
const MAX_PENDING_AGE = 30000;

const canMergeInsertText = (previous, next) => (
  previous.type === 'insert_text' && next.type === 'insert_text' &&
  previous.node_id && previous.node_id === next.node_id && Path.equals(previous.path, next.path) &&
  next.offset === previous.offset + previous.text.length &&
  previous.text.length + next.text.length <= MAX_MERGED_TEXT_LENGTH
);

class SocketManager {

  constructor(editor, document, config) {
    this.editor = editor;
    this.document = document;
    this.socketClient = new SocketClient(config);
    this.operationBatches = [];
    this.inFlightAck = null; // When set, the first batch is in flight.
    this.pendingWarningTimer = null;
    this.hasPendingWarning = false;
    this.replayedOperations = new WeakSet();
    this.eventBus = EventBus.getInstance();
    this.state = STATE.IDLE;
  }

  static getInstance = (editor, document, socketConfig) => {
    if (this.instance) {
      return this.instance;
    }

    if (!document || !socketConfig) {
      throw new Error('SocketManager init params is invalid. Place check your code to fix it.');
    }

    this.instance = new SocketManager(editor, document, socketConfig);
    return this.instance;
  };

  getDocumentVersion = () => {
    const { version } = this.document;
    return version;
  };

  updateDocumentVersion = (document) => {
    this.document['version'] = document.version;
  };

  receivePublishDocument = () => {
    this.eventBus.dispatch(INTERNAL_EVENT.PUBLISH_DOCUMENT);
  };

  receivePublishDocumentError = () => {
    this.eventBus.dispatch(INTERNAL_EVENT.PUBLISH_DOCUMENT_ERROR);
  };

  receiveRemoveDocument = () => {
    this.eventBus.dispatch(INTERNAL_EVENT.REMOVE_DOCUMENT);
  };

  receiveRemoveDocumentError = () => {
    this.eventBus.dispatch(INTERNAL_EVENT.REMOVE_DOCUMENT_ERROR);
  };

  receiveDocumentReplaced = () => {
    this.eventBus.dispatch(INTERNAL_EVENT.DOCUMENT_REPLACED);
  };

  receiveDocumentReplacedError = () => {
    this.eventBus.dispatch(INTERNAL_EVENT.DOCUMENT_REPLACED_ERROR);
  };

  receiveNewNotification = (notification) => {
    this.eventBus.dispatch(INTERNAL_EVENT.NEW_NOTIFICATION, notification);
  };

  sendUserUpdated = (name) => {
    this.socketClient.sendUserUpdated(name);
  };

  sendReloadImage = () => {
    this.socketClient.sendReloadImage();
  };

  getUnconfirmedBatchCount = () => this.operationBatches.length;

  onReceiveLocalOperations = (operations) => {
    if (this.editor.readonly) return;

    // Replayed operations are already queued with their original enqueue time.
    const newOperations = operations.filter(operation => !this.replayedOperations.has(operation));
    if (newOperations.length === 0) return;
    const wasEmpty = this.operationBatches.length === 0;
    const enqueuedAt = Date.now();
    // The first batch may already have been sent, even if its ACK was lost on disconnect.
    const tail = this.operationBatches.length > 1 ? this.operationBatches[this.operationBatches.length - 1] : null;
    if (tail?.operations.length === 1 && newOperations.length === 1 && canMergeInsertText(tail.operations[0], newOperations[0])) {
      const [previous] = tail.operations;
      tail.operations = [{ ...previous, text: previous.text + newOperations[0].text }];
    } else {
      this.operationBatches.push({ operations: newOperations, enqueuedAt });
    }

    if (wasEmpty && this.state !== STATE.NEED_RELOAD) {
      this.dispatchConnectState('is-saving');
    }
    this.checkPendingOperations();
    this.sendOperations();
  };

  checkPendingOperations = () => {
    clearTimeout(this.pendingWarningTimer);
    if (this.hasPendingWarning || this.state === STATE.NEED_RELOAD) return;
    const [oldestBatch] = this.operationBatches;
    if (!oldestBatch) return;

    const elapsed = Date.now() - oldestBatch.enqueuedAt;
    if (elapsed > MAX_PENDING_AGE || this.getUnconfirmedBatchCount() > MAX_PENDING_BATCHES) {
      this.hasPendingWarning = true;
      this.dispatchConnectState('pending_operations_exceed_limit');
      return;
    }

    this.pendingWarningTimer = setTimeout(this.checkPendingOperations, MAX_PENDING_AGE - elapsed + 1);
  };

  onPendingOperationsUpdated = (savedAt) => {
    if (this.operationBatches.length > 0) {
      this.checkPendingOperations();
      return;
    }

    clearTimeout(this.pendingWarningTimer);
    this.hasPendingWarning = false;
    this.dispatchConnectState(savedAt === undefined ? 'pending_operations_cleared' : 'saved', savedAt);
  };

  sendOperations = () => {
    if (this.editor.readonly || this.state !== STATE.IDLE || this.operationBatches.length === 0) return;
    stateDebug(`State changed: ${this.state} -> ${STATE.SENDING}`);
    this.state = STATE.SENDING;
    this.sendNextOperations();
  };

  sendNextOperations = () => {
    if (this.state !== STATE.SENDING || this.inFlightAck) return;
    const [batch] = this.operationBatches;
    if (!batch) {
      stateDebug(`State Changed: ${this.state} -> ${STATE.IDLE}`);
      this.state = STATE.IDLE;
      return;
    }

    const acknowledge = result => {
      if (this.inFlightAck !== acknowledge) return;
      this.inFlightAck = null;
      this.sendOperationsCallback(result);
    };
    this.inFlightAck = acknowledge;
    this.socketClient.sendOperations(batch.operations, this.document.version, this.editor.selection, acknowledge);
  };

  requireReload = (errorType, message) => {
    stateDebug(`State Changed: ${this.state} -> ${STATE.NEED_RELOAD}`);
    this.state = STATE.NEED_RELOAD;
    this.inFlightAck = null;
    clearTimeout(this.pendingWarningTimer);
    this.eventBus.dispatch(errorType, message);
  };

  sendOperationsCallback = (result) => {
    if (result && result.success) {
      this.operationBatches.shift();
      const { version: serverVersion } = result;
      this.document['version'] = serverVersion;
      this.onPendingOperationsUpdated(Date.now());

      // send next operations
      this.sendNextOperations();
      return;
    }

    const { error_type } = result || {};
    if (error_type === 'version_behind_server') {
      stateDebug(`State Changed: ${this.state} -> ${STATE.CONFLICT}`);
      this.state = STATE.CONFLICT;
      const { lose_operations } = result;
      this.resolveConflicting(lose_operations);

    } else if (error_type === 'execute_client_operations_error') {
      this.editor.isRemote = true;
      revertOperationList(this.editor, [this.operationBatches[0].operations]);
      this.operationBatches.shift();
      this.onPendingOperationsUpdated();

      // Set isRemote to false must be in Promise.resolve function, make sure the modification of isRemote is later than the onChange event
      Promise.resolve().then(_ => {
        this.editor.isRemote = false;
        this.dispatchConnectState(error_type);
        // Restore the Android saving indicator after the operation error.
        if (this.state === STATE.SENDING && this.operationBatches.length > 0) {
          this.dispatchConnectState('is-saving');
        }

        // send next operations
        this.sendNextOperations();
      });
    } else {
      this.requireReload(RELOAD_ERRORS.includes(error_type) ? error_type : 'sync_server_operations_error');
    }
  };

  onReceiveRemoteOperations = (params) => {
    // if this.disconnect is true, Then the message sent by the remote end cannot be received
    if (this.state !== STATE.IDLE) return;

    if (this.editor.readonly) return;

    const { version: serverVersion } = params;
    const { version: clientVersion } = this.document;
    if (serverVersion === clientVersion + 1) {
      // update execute remote operations flag
      this.editor.isRemote = true;

      const { operations } = params;
      // Update content & version
      serverDebug('execute remote operations: %O', operations);
      try {
        syncRemoteOperations(this.editor, operations);
      } catch (error) {
        this.requireReload('sync_server_operations_error');
        return;
      }

      // Update document
      this.document.version = serverVersion;
      this.document.children = this.editor.children;

      Promise.resolve().then(() => {
        this.editor.isRemote = false;
      });
    } else {
      // isConflict
      this.onConflictHappen();
    }
  };

  onReconnect = (result) => {
    if (this.state === STATE.NEED_RELOAD) return;
    const { version: serverVersion } = result;
    const clientVersion = this.getDocumentVersion();
    // The client version is inconsistent with the server version, and the latest operations performed by the server need to be loaded
    if (serverVersion !== clientVersion) {
      this.onConflictHappen();
      return;
    }

    // The version consistency indicates that there is no conflict and no processing is required
    stateDebug(`State Changed: ${this.state} -> ${STATE.IDLE}`);
    this.state = STATE.IDLE;
    this.sendOperations();
  };

  onConflictHappen = () => {
    stateDebug(`State Changed: ${this.state} -> ${STATE.CONFLICT}`);
    this.state = STATE.CONFLICT;
    this.socketClient.getRecentOperations();
  };

  onGetRecentOperations = (result) => {
    if (this.editor.readonly || this.state !== STATE.CONFLICT) return;
    const { mode, content } = result;
    conflictDebug('Start conflict resolution');
    // sync document
    if (mode === 'document') {
      const { version, children } = content;
      // 1. update document
      conflictDebug('Update local document to remote document');
      this.document.children = children;
      this.document.version = version;
      this.editor.children = children;
      this.editor.isRemote = true;
      this.editor.onChange();

      this.replayPendingBatches();
      return;
    }

    // mode os operations: sync operations
    // content is [{version, operations}, {version, operations}, ...]
    const loseOperations = content;
    this.resolveConflicting(loseOperations);
  };

  resolveConflicting = (loseOperations) => {
    if (this.editor.readonly) return;
    conflictDebug('resolve conflicts');
    this.editor.isRemote = true;
    try {
      const pendingOperations = this.operationBatches.map(batch => batch.operations);
      conflictDebug('Revert local operations: %O', pendingOperations);
      revertOperationList(this.editor, pendingOperations);

      loseOperations.sort((prev, next) => prev.version - next.version);
      for (const { operations, version } of loseOperations) {
        conflictDebug('Execute server operations: %O', operations);
        syncRemoteOperations(this.editor, operations);
        this.document.version = version;
        this.document.children = this.editor.children;
      }
    } catch {
      this.requireReload('sync_server_operations_error');
    }

    // Slate flushes the reverted and remote operations before replaying local batches.
    Promise.resolve().then(this.replayPendingBatches);
  };

  replayPendingBatches = () => {
    this.editor.isRemote = false;
    if (this.state === STATE.NEED_RELOAD) return;

    const start = this.editor.operations.length;
    const hadPendingOperations = this.operationBatches.length > 0;
    try {
      this.operationBatches = this.operationBatches.map(batch => {
        const offset = this.editor.operations.length;
        reExecRevertOperationList(this.editor, [batch.operations]);
        const operations = this.editor.operations.slice(offset).filter(operation => operation.type !== 'set_selection');
        return { ...batch, operations };
      }).filter(batch => batch.operations.length > 0);
    } catch {
      this.requireReload('sync_server_operations_error');
      return;
    } finally {
      // Slate's onChange must skip replayed operations, including a partial replay.
      this.editor.operations.slice(start).forEach(operation => this.replayedOperations.add(operation));
    }

    if (this.state !== STATE.CONFLICT) return;
    stateDebug(`State Changed: ${this.state} -> ${STATE.IDLE}`);
    this.state = STATE.IDLE;
    if (hadPendingOperations) this.onPendingOperationsUpdated();
    Promise.resolve().then(this.sendOperations);
  };

  sendCursorLocation = (location) => {
    this.socketClient.sendCursorLocation(location);
  };

  receiveCursorLocation = (params) => {
    if (this.editor.readonly) return;
    const { user, location, cursor_data: cursorData } = params;
    syncRemoteCursorLocation(this.editor, user, location, cursorData);
    return;
  };

  dispatchConnectState = (type, message) => {
    if (RELOAD_ERRORS.includes(type) || type === 'sync_server_operations_error') {
      this.requireReload(type, message);
      return;
    }

    if (type === 'leave-room') {
      deleteCursor(this.editor, message);
      this.editor.onCursor && this.editor.onCursor(this.editor.cursors);
    }

    if (type === 'disconnect' && this.state !== STATE.NEED_RELOAD) {
      this.inFlightAck = null;
      stateDebug(`State Changed: ${this.state} -> ${STATE.DISCONNECT}`);
      this.state = STATE.DISCONNECT;
    }

    if (type === 'connect' && this.state === STATE.DISCONNECT) {
      stateDebug(`State Changed: ${this.state} -> ${STATE.IDLE}`);
      this.state = STATE.IDLE;
    }

    this.eventBus.dispatch(type, message);
  };

  closeSocketConnect = () => {
    clearTimeout(this.pendingWarningTimer);
    this.inFlightAck = null;
    this.socketClient.disconnectWithServer();
  };

  receiveParticipantAdded = (uses) => {
    this.eventBus.dispatch(INTERNAL_EVENT.PARTICIPANT_ADDED, uses);
  };

  receiveParticipantRemoved = (email) => {
    this.eventBus.dispatch(INTERNAL_EVENT.PARTICIPANT_REMOVED, email);
  };

  static destroy = () => {
    clearTimeout(this.instance?.pendingWarningTimer);
    this.instance = null;
  };

}

export default SocketManager;
