import { io } from 'socket.io-client';

let socket;
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const socketUrl = apiUrl.replace(/\/api\/?$/, '');

export function getSocket() {
  if (!socket) {
    socket = io(socketUrl, {
      autoConnect: false,
    });
  }

  return socket;
}
