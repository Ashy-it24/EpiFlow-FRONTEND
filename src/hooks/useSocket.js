import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

export const useSocket = () => {
  const socketRef = useRef(null);

  useEffect(() => {
    // In dev, Vite proxies /socket.io to the backend
    // In prod, socket connects to same origin
    const url = window.location.origin;
    socketRef.current = io(url, {
      withCredentials: true,
    });
    return () => socketRef.current?.disconnect();
  }, []);

  return { socket: socketRef.current };
};
