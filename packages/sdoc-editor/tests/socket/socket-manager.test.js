import { createEditor } from '@seafile/slate';
import withNodeId from '../../src/node-id';
import SocketClient from '../../src/socket/socket-client';
import SocketManager from '../../src/socket/socket-manager';
import withSocketIO from '../../src/socket/with-socket-io';

jest.mock('../../src/socket/socket-client', () => jest.fn().mockImplementation(() => ({
  sendOperations: jest.fn(),
  sendCursorLocation: jest.fn(),
  getRecentOperations: jest.fn(),
  disconnectWithServer: jest.fn(),
})));
jest.mock('../../src/constants', () => ({}));
jest.mock('../../src/cursor/helper', () => ({}));
jest.mock('../../src/extension/core', () => {
  const { Node } = require('@seafile/slate');
  return { getNode: (editor, path) => Node.has(editor, path) ? Node.get(editor, path) : null };
});
jest.mock('../../src/utils/debug', () => ({
  clientDebug: jest.fn(), conflictDebug: jest.fn(), serverDebug: jest.fn(), stateDebug: jest.fn(),
}));

describe('SocketManager operation batches', () => {
  let manager;
  let acknowledge;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    manager = new SocketManager({ readonly: false, selection: null }, { version: 1 }, {});
    jest.spyOn(manager.eventBus, 'dispatch').mockImplementation(() => {});
    manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'a' }]);
    acknowledge = manager.socketClient.sendOperations.mock.calls[0][3];
    manager.eventBus.dispatch.mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  test.each([
    'server_error', 'permission_denied', 'invalid_params', 'unsupported_event', 'unknown_error',
  ])('requests a refresh and stops sending after %s', errorType => {
    acknowledge({ success: false, error_type: errorType });
    manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'b' }]);

    expect(manager.state).toBe('need_reload');
    expect(manager.inFlightAck).toBeNull();
    expect(manager.eventBus.dispatch).toHaveBeenCalledWith('sync_server_operations_error', undefined);
    expect(manager.socketClient.sendOperations).toHaveBeenCalledTimes(1);
    expect(manager.getUnconfirmedBatchCount()).toBe(2);
    expect(manager.operationBatches[0].operations).toEqual([{ type: 'insert_text', text: 'a' }]);
    manager.dispatchConnectState('disconnect');
    manager.onReconnect({ version: 1 });
    expect(manager.socketClient.sendOperations).toHaveBeenCalledTimes(1);
  });

  test('handles an empty acknowledgement as a synchronization failure', () => {
    acknowledge(undefined);

    expect(manager.state).toBe('need_reload');
    expect(manager.eventBus.dispatch).toHaveBeenCalledWith('sync_server_operations_error', undefined);
  });

  test('keeps the existing expiry error handling', () => {
    acknowledge({ success: false, error_type: 'token_expired' });

    expect(manager.state).toBe('need_reload');
    expect(manager.eventBus.dispatch).toHaveBeenCalledWith('token_expired', undefined);
  });

  test('keeps version conflict resolution', () => {
    const [batch] = manager.operationBatches;
    manager.resolveConflicting = jest.fn();
    acknowledge({ success: false, error_type: 'version_behind_server', lose_operations: [] });

    expect(manager.state).toBe('conflict');
    expect(manager.resolveConflicting).toHaveBeenCalledWith([]);
    expect(manager.operationBatches[0]).toBe(batch);
    expect(manager.getUnconfirmedBatchCount()).toBe(1);
  });

  test('continues sending after a successful acknowledgement', () => {
    manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'b' }]);
    expect(manager.getUnconfirmedBatchCount()).toBe(2);

    acknowledge({ success: true, version: 2 });

    expect(manager.document.version).toBe(2);
    expect(manager.socketClient.sendOperations).toHaveBeenCalledTimes(2);
    expect(SocketClient).toHaveBeenCalledTimes(1);
    expect(manager.operationBatches[0].operations).toEqual([{ type: 'insert_text', text: 'b' }]);
    expect(manager.getUnconfirmedBatchCount()).toBe(1);
    expect(manager.eventBus.dispatch).not.toHaveBeenCalledWith('saved', expect.any(Number));

    manager.socketClient.sendOperations.mock.calls[1][3]({ success: true, version: 3 });
    expect(manager.getUnconfirmedBatchCount()).toBe(0);
    expect(manager.eventBus.dispatch).toHaveBeenCalledWith('saved', Date.now());
  });

  test.each([
    { path: [1, 0] },
    { node_id: 'another-text' },
    { node_id: undefined },
    { offset: 0 },
    { type: 'remove_text' },
    { text: 'c'.repeat(4096) },
  ])('keeps a separate batch when the next insertion changes %j', change => {
    const previous = { type: 'insert_text', path: [0, 0], node_id: 'text', offset: 1, text: 'b' };
    const next = { ...previous, offset: 2, text: 'c', ...change };
    manager.onReceiveLocalOperations([previous]);
    manager.onReceiveLocalOperations([next]);

    expect(manager.operationBatches.slice(1).map(batch => batch.operations)).toEqual([[previous], [next]]);
  });

  test('counts the in-flight batch toward the backlog limit', () => {
    for (let index = 0; index < 199; index++) {
      manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'b' }]);
    }
    expect(manager.getUnconfirmedBatchCount()).toBe(200);
    expect(manager.eventBus.dispatch).not.toHaveBeenCalled();

    manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'c' }]);
    expect(manager.getUnconfirmedBatchCount()).toBe(201);
    expect(manager.eventBus.dispatch).toHaveBeenCalledWith('pending_operations_exceed_limit', undefined);

    acknowledge({ success: true, version: 2 });
    expect(manager.getUnconfirmedBatchCount()).toBe(200);
    manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'd' }]);
    manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'e' }]);
    expect(manager.eventBus.dispatch.mock.calls).toEqual([['pending_operations_exceed_limit', undefined]]);
  });

  test('warns once without further input after the oldest remaining batch exceeds 30 seconds', () => {
    jest.advanceTimersByTime(20000);
    manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'b' }]);
    acknowledge({ success: true, version: 2 });

    jest.advanceTimersByTime(30000);
    expect(manager.eventBus.dispatch).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(manager.eventBus.dispatch.mock.calls).toEqual([['pending_operations_exceed_limit', undefined]]);

    manager.socketClient.sendOperations.mock.calls[1][3]({ success: true, version: 3 });
    manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'c' }]);
    manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'd' }]);
    expect(manager.eventBus.dispatch.mock.calls).toEqual([
      ['pending_operations_exceed_limit', undefined],
      ['saved', Date.now()],
      ['is-saving', undefined],
    ]);
    jest.advanceTimersByTime(30001);
    expect(manager.eventBus.dispatch).toHaveBeenLastCalledWith('pending_operations_exceed_limit', undefined);
  });

  test.each(['token_expired', 'sync_server_operations_error', 'close'])(
    'stops monitoring and disregards old acknowledgements on %s',
    event => {
      if (event === 'close') {
        manager.closeSocketConnect();
      } else {
        manager.dispatchConnectState(event);
        manager.onReceiveLocalOperations([{ type: 'insert_text', text: 'b' }]);
      }
      manager.eventBus.dispatch.mockClear();

      acknowledge({ success: true, version: 2 });
      jest.advanceTimersByTime(30001);

      expect(manager.document.version).toBe(1);
      expect(manager.getUnconfirmedBatchCount()).toBeGreaterThan(0);
      expect(manager.eventBus.dispatch).not.toHaveBeenCalled();
    }
  );

  test('reuses the original batch on reconnect and ignores acknowledgements for the previous attempt', () => {
    const [batch] = manager.operationBatches;
    manager.dispatchConnectState('disconnect');
    expect(manager.inFlightAck).toBeNull();

    manager.onReconnect({ version: 1 });
    const retry = manager.socketClient.sendOperations.mock.calls[1][3];
    acknowledge({ success: true, version: 2 });
    expect(manager.document.version).toBe(1);
    expect(manager.getUnconfirmedBatchCount()).toBe(1);
    expect(manager.operationBatches[0]).toBe(batch);

    retry({ success: true, version: 2 });
    expect(manager.document.version).toBe(2);
    expect(manager.getUnconfirmedBatchCount()).toBe(0);
  });
});

describe('SocketManager conflict replay', () => {
  let editor;
  let manager;
  let clock;

  const insertText = (path, offset, text, nodeId) => ({
    type: 'insert_text', path, offset, text, node_id: nodeId,
  });

  const replaceDocumentOnReconnect = () => {
    manager.dispatchConnectState('disconnect');
    manager.onReconnect({ version: 5 });
    manager.onGetRecentOperations({
      mode: 'document',
      content: { version: 5, children: [{ id: 'paragraph', children: [{ id: 'text', text: 'y' }] }] },
    });
  };

  beforeEach(() => {
    const config = { user: {} };
    const document = { version: 1 };
    editor = withSocketIO(createEditor(), { document, config });
    editor.children = [{ id: 'paragraph', children: [{ id: 'text', text: 'x' }] }];
    manager = SocketManager.getInstance(editor, document, config);
    jest.spyOn(manager.eventBus, 'dispatch').mockImplementation(() => {});
    clock = jest.spyOn(Date, 'now').mockReturnValue(1000);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    SocketManager.destroy();
  });

  test('combines only queued adjacent text insertions from separate Slate changes', async () => {
    withNodeId(editor);
    const point = { path: [0, 0], offset: 1 };
    editor.selection = { anchor: point, focus: point };
    const send = manager.socketClient.sendOperations;

    editor.insertText('a');
    await Promise.resolve();
    editor.insertText('你😀');
    await Promise.resolve();
    const originalInsertion = manager.operationBatches[1].operations[0];
    editor.insertText('好');
    await Promise.resolve();
    expect(send).toHaveBeenCalledTimes(1);
    expect(originalInsertion.text).toBe('你😀');

    clock.mockReturnValue(2000);
    send.mock.calls[0][3]({ success: true, version: 2 });
    const combined = insertText([0, 0], 2, '你😀好', 'text');
    expect(send.mock.calls[1].slice(0, 2)).toEqual([[combined], 2]);
    expect(manager.operationBatches[0].enqueuedAt).toBe(1000);

    manager.dispatchConnectState('disconnect');
    editor.insertText('！');
    await Promise.resolve();
    manager.onReconnect({ version: 2 });
    expect(send.mock.calls[2].slice(0, 2)).toEqual([[combined], 2]);
    send.mock.calls[2][3]({ success: true, version: 3 });
    expect(send.mock.calls[3].slice(0, 2)).toEqual([[insertText([0, 0], 6, '！', 'text')], 3]);
    expect(editor.children[0].children[0].text).toBe('xa你😀好！');
  });

  test('keeps both enqueue times and sends the rebased operations once', async () => {
    editor.apply(insertText([0, 0], 1, 'a', 'text'));
    await Promise.resolve();
    clock.mockReturnValue(2000);
    editor.apply(insertText([0, 0], 2, 'b', 'text'));
    await Promise.resolve();

    const send = manager.socketClient.sendOperations;
    clock.mockReturnValue(32000);
    send.mock.calls[0][3]({
      success: false,
      error_type: 'version_behind_server',
      lose_operations: [{
        version: 2,
        operations: [{
          type: 'insert_node', path: [0], node: { id: 'remote', children: [{ text: 'remote' }] },
        }],
      }],
    });

    expect(manager.getUnconfirmedBatchCount()).toBe(2);
    // Slate flushes the remote edits, then the replayed local edits.
    await Promise.resolve();
    await Promise.resolve();

    expect(editor.children[1].children[0].text).toBe('xab');
    expect(manager.operationBatches.map(batch => batch.enqueuedAt)).toEqual([1000, 2000]);
    expect(send.mock.calls[1].slice(0, 2)).toEqual([[insertText([1, 0], 1, 'a', 'text')], 2]);

    send.mock.calls[1][3]({ success: true, version: 3 });
    expect(send.mock.calls[2].slice(0, 2)).toEqual([[insertText([1, 0], 2, 'b', 'text')], 3]);
    send.mock.calls[2][3]({ success: true, version: 4 });
    expect(send).toHaveBeenCalledTimes(3);
    expect(manager.getUnconfirmedBatchCount()).toBe(0);
  });

  test('replays an unconfirmed batch when reconnect replaces the document', async () => {
    editor.apply(insertText([0, 0], 1, 'a', 'text'));
    await Promise.resolve();
    replaceDocumentOnReconnect();
    await Promise.resolve();

    expect(editor.children[0].children[0].text).toBe('ya');
    expect(manager.operationBatches[0].enqueuedAt).toBe(1000);
    expect(manager.socketClient.sendOperations.mock.calls[1].slice(0, 2)).toEqual([
      [insertText([0, 0], 1, 'a', 'text')], 5,
    ]);
    expect(manager.getUnconfirmedBatchCount()).toBe(1);
  });

  test('finishes a rejected last edit without reporting it as saved', async () => {
    editor.apply(insertText([0, 0], 1, 'a', 'text'));
    await Promise.resolve();
    manager.eventBus.dispatch.mockClear();
    manager.socketClient.sendOperations.mock.lastCall[3]({
      success: false, error_type: 'execute_client_operations_error',
    });
    await Promise.resolve();

    expect(editor.children[0].children[0].text).toBe('x');
    expect(manager.getUnconfirmedBatchCount()).toBe(0);
    expect(manager.eventBus.dispatch).toHaveBeenCalledWith('pending_operations_cleared', undefined);
    expect(manager.eventBus.dispatch).toHaveBeenCalledWith('execute_client_operations_error', undefined);
    expect(manager.eventBus.dispatch).not.toHaveBeenCalledWith('saved', expect.any(Number));
  });

  test('finishes when conflict replay produces an empty queue', async () => {
    editor.apply(insertText([0, 0], 1, 'a', 'text'));
    await Promise.resolve();
    manager.eventBus.dispatch.mockClear();
    manager.dispatchConnectState('disconnect');
    manager.onReconnect({ version: 5 });
    manager.onGetRecentOperations({
      mode: 'document',
      content: { version: 5, children: [{ id: 'other-paragraph', children: [{ id: 'other-text', text: 'y' }] }] },
    });
    await Promise.resolve();

    expect(manager.getUnconfirmedBatchCount()).toBe(0);
    expect(manager.eventBus.dispatch).toHaveBeenCalledWith('pending_operations_cleared', undefined);
    expect(manager.eventBus.dispatch).not.toHaveBeenCalledWith('saved', expect.any(Number));
  });

  test('retains the original batch when replay only applies part of it', async () => {
    editor.apply(insertText([0, 0], 1, 'a', 'text'));
    editor.apply(insertText([0, 0], 2, 'b', 'text'));
    await Promise.resolve();
    const [batch] = manager.operationBatches;

    const apply = editor.apply;
    jest.spyOn(editor, 'apply').mockImplementation(operation => {
      if (operation.text === 'b') throw new Error('Replay failed');
      apply(operation);
    });
    replaceDocumentOnReconnect();
    await Promise.resolve();

    expect(editor.children[0].children[0].text).toBe('ya');
    expect(manager.state).toBe('need_reload');
    expect(manager.operationBatches[0]).toBe(batch);
    expect(manager.getUnconfirmedBatchCount()).toBe(1);
    expect(manager.socketClient.sendOperations).toHaveBeenCalledTimes(1);
  });
});
