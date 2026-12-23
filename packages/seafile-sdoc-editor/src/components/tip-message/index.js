import React from 'react';
import { withTranslation } from 'react-i18next';
import { EventBus, toaster } from '@seafile/sdoc-editor';
import dayjs from 'dayjs';
import PropTypes from 'prop-types';

import './style.css';

const SAVE_STATUS_DURATION = 1000;

const propTypes = {
  isEditMode: PropTypes.bool,
  t: PropTypes.func.isRequired,
};

class TipMessage extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      isSaving: false,
      lastSavedAt: '',
    };
    this.saveStatusShownAt = null;
    this.isSyncBlocked = false;
  }

  componentDidMount() {
    const eventBus = EventBus.getInstance();
    this.unsubscribeSavingEvent = eventBus.subscribe('is-saving', this.onDocumentSaving);
    this.unsubscribeSavedEvent = eventBus.subscribe('saved', this.onDocumentSaved);
    this.unsubscribeConnectEvent = eventBus.subscribe('connect', this.onConnect);
    // offline reconnect
    this.unsubscribeDisconnectEvent = eventBus.subscribe('disconnect', this.onDisconnect);
    this.unsubscribeReconnectErrorEvent = eventBus.subscribe('reconnect_error', this.onReconnectError);
    this.unsubscribeReconnectEvent = eventBus.subscribe('reconnect', this.onReconnect);

    // server return error
    this.unsubscribeOpExecError = eventBus.subscribe('execute_client_operations_error', this.onOperationExecuteError);
    this.unsubscribeSyncServerOpError = eventBus.subscribe('sync_server_operations_error', this.onSyncServerOperationError);
    this.unsubscribeDocumentLoadError = eventBus.subscribe('load_document_content_error', this.onInternalServerExecError);
    this.unsubscribeOperationsSaveError = eventBus.subscribe('save_operations_to_database_error', this.onInternalServerExecError);
    this.unsubscribeTokenExpiredEvent = eventBus.subscribe('token_expired', this.onTokenExpiredError);

    // local error
    this.unsubscribePendingOpExceedLimit = eventBus.subscribe('pending_operations_exceed_limit', this.onPendingOpExceedLimit);
    this.unsubscribePendingOperationsCleared = eventBus.subscribe('pending_operations_cleared', this.onPendingOperationsCleared);
  }

  componentWillUnmount() {
    this.unsubscribeSavingEvent();
    this.unsubscribeSavedEvent();
    this.unsubscribeConnectEvent();

    this.unsubscribeDisconnectEvent();
    this.unsubscribeReconnectErrorEvent();
    this.unsubscribeReconnectEvent();

    this.unsubscribeOpExecError();
    this.unsubscribeSyncServerOpError();
    this.unsubscribePendingOpExceedLimit();
    this.unsubscribePendingOperationsCleared();
    this.unsubscribeDocumentLoadError();
    this.unsubscribeOperationsSaveError();
    this.unsubscribeTokenExpiredEvent();

    clearTimeout(this.saveStatusTimer);
    this.closePendingOperationsToast();
    this.connectionToast?.close();
    this.blockingErrorToast?.close();
  }

  onOperationExecuteError = () => {
    const { t } = this.props;
    const message = t('Failed_to_execute_operation_on_server');
    toaster.warning(message, { hasCloseButton: true });
  };

  onSyncServerOperationError = () => {
    if (this.isSyncBlocked) return;
    this.onSyncBlocked();
    const { t } = this.props;
    const message = t('Failed_to_sync_with_server_operations');
    this.blockingErrorToast = toaster.danger(message, { hasCloseButton: false, duration: null });
  };

  onInternalServerExecError = () => {
    if (this.isSyncBlocked) return;
    this.onSyncBlocked();
    const { t } = this.props;
    const message = t('Internal_server_exec_operations_error');
    this.blockingErrorToast = toaster.danger(message, { hasCloseButton: false, duration: null });
  };

  onTokenExpiredError = () => {
    if (this.isSyncBlocked) return;
    this.onSyncBlocked();
    const { t } = this.props;
    const message = t('Token_expired_Please_refresh_the_page');
    this.blockingErrorToast = toaster.danger(message, { duration: null });
  };

  onSyncBlocked = () => {
    this.isSyncBlocked = true;
    clearTimeout(this.saveStatusTimer);
    this.closePendingOperationsToast();
    this.onConnect();
    this.setState({ isSaving: false });
  };

  onPendingOpExceedLimit = () => {
    if (this.isSyncBlocked || this.pendingOperationsToast) return;
    const { t } = this.props;
    const message = t('Pending_operations_exceed_limit');
    this.pendingOperationsToast = toaster.warning(message, { hasCloseButton: false, duration: null });
  };

  closePendingOperationsToast = () => {
    this.pendingOperationsToast?.close();
    this.pendingOperationsToast = null;
  };

  onPendingOperationsCleared = () => {
    clearTimeout(this.saveStatusTimer);
    this.isShowingSaving = false;
    this.saveStatusShownAt = null;
    this.closePendingOperationsToast();
    this.setState({ isSaving: false });
  };

  onDisconnect = () => {
    if (this.isSyncBlocked) return;
    const { t, isEditMode } = this.props;
    if (!isEditMode) return;
    const message = t('Server_is_not_connected_Operation_will_be_sent_to_server_later');
    this.connectionToast?.close();
    this.connectionToast = toaster.warning(message, { hasCloseButton: true, duration: null });
  };

  onReconnectError = () => {
    if (this.isSyncBlocked) return;
    if (!this.isConnectError) {
      this.isConnectError = true;
      const { t } = this.props;
      const message = t('Server_is_disconnected_Reconnecting');
      this.connectionToast?.close();
      this.connectionToast = toaster.warning(message, { hasCloseButton: true, duration: null });
    }
  };

  onConnect = () => {
    this.isConnectError = false;
    this.connectionToast?.close();
    this.connectionToast = null;
  };

  onReconnect = () => {
    if (this.isSyncBlocked) return;
    this.onConnect();
    const { t } = this.props;
    const message = t('Server_is_reconnected');
    toaster.success(message); // close after serval seconds
  };

  onDocumentSaving = () => {
    if (this.isSyncBlocked) return;
    this.setSavingStatus(true);
  };

  onDocumentSaved = (lastSavedAt) => {
    if (this.isSyncBlocked) return;
    this.closePendingOperationsToast();
    this.setState({ lastSavedAt });
    this.setSavingStatus(false);
  };

  setSavingStatus = (isSaving) => {
    clearTimeout(this.saveStatusTimer);
    if (this.isShowingSaving === isSaving) return;

    const showStatus = () => {
      this.isShowingSaving = isSaving;
      this.saveStatusShownAt = Date.now();
      this.setState({ isSaving });
    };

    const delay = this.saveStatusShownAt === null ? 0 : SAVE_STATUS_DURATION - (Date.now() - this.saveStatusShownAt);
    if (delay > 0) {
      this.saveStatusTimer = setTimeout(showStatus, delay);
    } else {
      showStatus();
    }
  };

  render = () => {
    if (this.isSyncBlocked) return null;
    const { t } = this.props;
    const { isSaving, lastSavedAt } = this.state;

    if (isSaving) {
      return <span className="sdoc-tip-message">{t('Saving')}</span>;
    }

    if (lastSavedAt) {
      return (
        <span className='sdoc-tip-message'>
          <span className='sdocfont sdoc-save-tip mr-2'></span>
          <span className='save-time'>{dayjs(lastSavedAt).format('HH:mm')}</span>
        </span>
      );
    }

    return null;
  };
}

TipMessage.propTypes = propTypes;

export default withTranslation('sdoc-editor')(TipMessage);
