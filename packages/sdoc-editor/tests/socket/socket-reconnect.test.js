import io from 'socket.io-client';
import SocketManager from '../../src/socket/socket-manager';

jest.mock('socket.io-client', () => jest.fn());
jest.mock('../../src/constants', () => ({}));
jest.mock('../../src/cursor/helper', () => ({}));
jest.mock('../../src/extension/core', () => ({}));
jest.mock('../../src/utils/debug', () => ({
  clientDebug: jest.fn(), conflictDebug: jest.fn(), serverDebug: jest.fn(), stateDebug: jest.fn(),
}));

const createSocket = () => {
  const listeners = new Map();
  const managerListeners = new Map();
  return {
    on: (event, callback) => listeners.set(event, callback),
    receive: (event, ...args) => listeners.get(event)(...args),
    io: { on: (event, callback) => managerListeners.set(event, callback) },
    reconnect: () => managerListeners.get('reconnect')(),
    emit: jest.fn(),
    disconnect: jest.fn(),
  };
};

describe('Socket reconnect after joining the room', () => {
  const config = { docUuid: 'test-document', user: {} };
  const operations = [{ type: 'insert_text', text: 'a' }];
  let socket;
  let manager;

  const joinRoom = (transport, version) => {
    transport.receive('connect');
    expect(transport.emit).toHaveBeenLastCalledWith('join-room', expect.any(Function));
    transport.emit.mock.lastCall[1]({ success: true, version });
  };

  const replaceSocket = async () => {
    const replacement = createSocket();
    io.mockReturnValueOnce(replacement);
    socket.receive('disconnect', 'ping timeout');
    await jest.advanceTimersByTimeAsync(2000);
    expect(io).toHaveBeenCalledTimes(2);
    return replacement;
  };

  beforeEach(() => {
    jest.useFakeTimers();
    socket = createSocket();
    io.mockReset().mockReturnValue(socket);
    manager = SocketManager.getInstance({ selection: null }, { version: 1 }, config);
    joinRoom(socket, 1);
    manager.onReceiveLocalOperations(operations);
  });

  afterEach(() => {
    SocketManager.destroy();
    jest.useRealTimers();
  });

  test.each(['ping timeout', 'automatic reconnect'])('resends the unconfirmed edit after %s without further input', async reason => {
    let transport = socket;
    if (reason === 'ping timeout') {
      transport = await replaceSocket();
    } else {
      socket.receive('disconnect', 'transport close');
      socket.reconnect();
    }

    joinRoom(transport, 1);

    expect(transport.emit).toHaveBeenLastCalledWith('update-document', {
      doc_uuid: config.docUuid, user: config.user, operations, version: 1, selection: null,
    }, expect.any(Function));
    transport.emit.mock.lastCall[2]({ success: true, version: 2 });
    expect(manager.getUnconfirmedBatchCount()).toBe(0);
  });

  test('requests missing operations before resending when the replacement socket joins at a newer version', async () => {
    const replacement = await replaceSocket();
    joinRoom(replacement, 2);

    expect(replacement.emit.mock.calls).toEqual([
      ['join-room', expect.any(Function)],
      ['sync-document', { doc_uuid: config.docUuid, version: 1 }, expect.any(Function)],
    ]);
    expect(manager.getUnconfirmedBatchCount()).toBe(1);
  });
});
