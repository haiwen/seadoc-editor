import React, { act } from 'react';
import { toaster } from '@seafile/sdoc-editor';
import { createRoot } from 'react-dom/client';
import socketIOClient from 'socket.io-client';
import Tip from '../../../seafile-sdoc-editor/src/components/tip-message';
import { dispatchSystemEvent } from '../../src/android/dispatch-system-event';
import MobileMessage from '../../src/android/mobile-message';
import Client from '../../src/socket/socket-client';
import Manager from '../../src/socket/socket-manager';
import EventBus from '../../src/utils/event-bus';

jest.mock('socket.io-client', () => jest.fn());
jest.mock('../../src/socket/socket-manager', () => ({
  __esModule: true, default: { getInstance: jest.fn() },
}));
jest.mock('../../src/utils/debug', () => ({ clientDebug: jest.fn(), serverDebug: jest.fn() }));
jest.mock('../../src/android/dispatch-system-event', () => ({ dispatchSystemEvent: jest.fn() }));
jest.mock('react-i18next', () => ({ withTranslation: () => Component => Component }));
// CI runs tests before building the workspace package entry point.
jest.mock('@seafile/sdoc-editor', () => ({
  EventBus: jest.requireActual('../../src/utils/event-bus').default,
  toaster: { warning: jest.fn(() => ({ close: jest.fn() })), danger: jest.fn(), success: jest.fn() },
}), { virtual: true });

describe('Socket expiry refresh message', () => {
  let root;
  let container;
  let bus;
  let socket;
  let listeners;
  let client;
  let manager;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    jest.useFakeTimers();
    jest.clearAllMocks();
    EventBus.instance = null;
    bus = EventBus.getInstance();
    manager = {
      dispatchConnectState: (type, payload) => bus.dispatch(type, payload),
      getDocumentVersion: () => 1,
      onGetRecentOperations: jest.fn(),
    };
    Manager.getInstance.mockReturnValue(manager);
    listeners = new Map();
    socket = { on: (type, callback) => listeners.set(type, callback), emit: jest.fn(), io: { on: jest.fn() } };
    socketIOClient.mockReturnValue(socket);
    client = new Client({ docUuid: 'test-document' });
    container = document.createElement('div');
    root = createRoot(container);
    act(() => root.render(<Tip isEditMode t={key => key} />));
  });

  afterEach(() => {
    act(() => root.unmount());
    jest.useRealTimers();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  });

  test('preserves the expiry message through subsequent connection and queue events', () => {
    act(() => bus.dispatch('pending_operations_exceed_limit'));
    const syncToast = toaster.warning.mock.results[0].value;
    act(() => {
      listeners.get('token-expired')({ error_type: 'token_expired' });
      listeners.get('disconnect')('io server disconnect');
      for (const type of ['pending_operations_exceed_limit', 'reconnect_error', 'reconnect', 'connect', 'token_expired']) {
        bus.dispatch(type);
      }
    });

    expect(toaster.danger).toHaveBeenCalledWith('Token_expired_Please_refresh_the_page', { duration: null });
    expect(toaster.danger).toHaveBeenCalledTimes(1);
    expect(syncToast.close).toHaveBeenCalledTimes(1);
    expect(toaster.warning).toHaveBeenCalledTimes(1);
    expect(toaster.success).not.toHaveBeenCalled();
  });

  test.each([
    { message: 'authentication failed', data: { code: 'token_expired' } },
    { message: 'jwt expired' },
  ])('shows the refresh message for an expired handshake: %j', error => {
    act(() => listeners.get('connect_error')(error));

    expect(toaster.danger).toHaveBeenCalledWith('Token_expired_Please_refresh_the_page', { duration: null });
  });

  test.each(['server_error', 'permission_denied', 'token_expired'])('shows a refresh message after sync-document returns %s', errorType => {
    client.getRecentOperations();
    const acknowledge = socket.emit.mock.calls[0][2];
    act(() => acknowledge({ success: false, error_type: errorType }));

    expect(toaster.danger).toHaveBeenCalledTimes(1);
    expect(manager.onGetRecentOperations).not.toHaveBeenCalled();
  });

  test('keeps the queue warning through reconnect until the entire queue is saved', () => {
    act(() => {
      bus.dispatch('is-saving');
      bus.dispatch('pending_operations_exceed_limit');
      bus.dispatch('pending_operations_exceed_limit');
      bus.dispatch('disconnect');
      bus.dispatch('reconnect');
      bus.dispatch('connect');
    });

    const [syncToast, disconnectToast] = toaster.warning.mock.results.map(result => result.value);
    expect(toaster.warning).toHaveBeenCalledTimes(2);
    expect(toaster.warning).toHaveBeenCalledWith('Pending_operations_exceed_limit', {
      hasCloseButton: false,
      duration: null,
    });
    expect(disconnectToast.close).toHaveBeenCalledTimes(1);
    expect(syncToast.close).not.toHaveBeenCalled();
    expect(container.textContent).toBe('Saving');

    act(() => bus.dispatch('saved', Date.now()));
    expect(syncToast.close).toHaveBeenCalledTimes(1);
    act(() => jest.advanceTimersByTime(999));
    expect(container.textContent).toBe('Saving');
    act(() => jest.advanceTimersByTime(1));
    expect(container.querySelector('.save-time')).not.toBeNull();

    act(() => bus.dispatch('is-saving'));
    act(() => jest.advanceTimersByTime(999));
    expect(container.querySelector('.save-time')).not.toBeNull();
    act(() => jest.advanceTimersByTime(1));
    expect(container.textContent).toBe('Saving');
  });

  test('keeps saving when a new batch arrives before the saved status is shown', () => {
    act(() => {
      bus.dispatch('is-saving');
      bus.dispatch('saved', Date.now());
    });
    act(() => jest.advanceTimersByTime(500));
    act(() => bus.dispatch('is-saving'));
    act(() => jest.advanceTimersByTime(500));

    expect(container.textContent).toBe('Saving');

    act(() => bus.dispatch('saved', Date.now()));
    expect(container.querySelector('.save-time')).not.toBeNull();
  });

  test('clears the warning without advancing the saved time when edits were discarded', () => {
    act(() => bus.dispatch('saved', new Date(2026, 11, 23, 12, 34).getTime()));
    act(() => {
      bus.dispatch('is-saving');
      bus.dispatch('pending_operations_exceed_limit');
      bus.dispatch('pending_operations_cleared');
    });

    expect(toaster.warning.mock.results[0].value.close).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.save-time').textContent).toBe('12:34');
  });

  test('forwards the saving and completion events to Android once', () => {
    act(() => root.render(<MobileMessage />));
    act(() => {
      bus.dispatch('is-saving');
      bus.dispatch('pending_operations_exceed_limit');
      bus.dispatch('saved', Date.now());
    });
    expect(dispatchSystemEvent.mock.calls).toEqual([
      ['document_is_saving'],
      ['pending_operations_exceed_limit'],
      ['document_is_saved'],
    ]);
  });
});
