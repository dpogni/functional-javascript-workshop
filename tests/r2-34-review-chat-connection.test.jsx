import { render, screen, fireEvent } from '@testing-library/react';
import ChatRoom from '@ex/r2-34-review-chat-connection/ChatRoom.jsx';

function fakeServer() {
  const log = [];
  const open = new Set();
  const createConnection = ({ serverUrl, roomId }) => {
    const conn = {
      roomId,
      connect() {
        open.add(conn);
        log.push(`connect ${roomId}`);
      },
      disconnect() {
        open.delete(conn);
        log.push(`disconnect ${roomId}`);
      },
    };
    return conn;
  };
  return { createConnection, log, open };
}

describe('34 · Code review: chat room connection', () => {
  test('connects once to the current room', () => {
    const server = fakeServer();
    render(<ChatRoom roomId="general" createConnection={server.createConnection} />);
    expect(server.log).toEqual(['connect general']);
    expect(server.open.size).toBe(1);
  });

  test('typing a message does not reconnect', () => {
    const server = fakeServer();
    render(<ChatRoom roomId="general" createConnection={server.createConnection} />);
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'h' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'hi' } });
    expect(server.log).toEqual(['connect general']);
  });

  test('a new room disconnects the old one and connects once', () => {
    const server = fakeServer();
    const { rerender } = render(<ChatRoom roomId="general" createConnection={server.createConnection} />);
    rerender(<ChatRoom roomId="random" createConnection={server.createConnection} />);
    expect(server.log).toEqual(['connect general', 'disconnect general', 'connect random']);
    expect([...server.open].map((c) => c.roomId)).toEqual(['random']);
  });

  test('unmounting disconnects', () => {
    const server = fakeServer();
    const { unmount } = render(<ChatRoom roomId="general" createConnection={server.createConnection} />);
    unmount();
    expect(server.open.size).toBe(0);
  });
});
