import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';

interface RadioStatus {
  currentProgram: {
    _id: string;
    title: string;
    description?: string;
    bannerImage?: string;
    presenters?: Array<{
      _id: string;
      firstName?: string;
      lastName?: string;
      fullName?: string;
      role?: string;
    }>;
    schedule: {
      days: string[];
      time: string;
    };
    category: string;
    isActive: boolean;
    isLive: boolean;
  } | null;
  nextProgram: {
    _id: string;
    title: string;
    description?: string;
    bannerImage?: string;
    presenters?: Array<{
      _id: string;
      firstName?: string;
      lastName?: string;
      fullName?: string;
      role?: string;
    }>;
    schedule: {
      days: string[];
      time: string;
    };
    category: string;
    isActive: boolean;
    isLive: boolean;
  } | null;
  timeUntilNext: string;
  isStreamAvailable: boolean;
  streamUrl: string;
  timestamp: string;
  nowPlaying?: {
    title?: string;
    artist?: string;
    album?: string;
  } | null;
}

interface WebSocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  radioStatus: RadioStatus | null;
  isRadioStatusLoading: boolean;
  error: string | null;
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

interface WebSocketProviderProps {
  children: ReactNode;
}

export const WebSocketProvider: React.FC<WebSocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [radioStatus, setRadioStatus] = useState<RadioStatus | null>(null);
  const [isRadioStatusLoading, setIsRadioStatusLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    // For websocket, we need the base URL without /api suffix
    // Socket.IO connects to the root of the server, not to /api
    const apiUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL || 'http://localhost:5000';
    
    // Initialize socket connection with simpler config
    const newSocket = io(apiUrl, {
      transports: ['polling', 'websocket'],
      timeout: 10000,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 3
    });

            newSocket.on('connect', () => {
              setIsConnected(true);
              setError(null);
            });

            newSocket.on('disconnect', () => {
              setIsConnected(false);
            });

            newSocket.on('connect_error', (error) => {
              setError(`Connection failed: ${error.message}`);
              setIsConnected(false);
            });

            newSocket.on('error', (error) => {
              setError(`WebSocket error: ${error}`);
            });

            // Listen for radio status updates
            newSocket.on('radio-status-update', (status: RadioStatus) => {
              setRadioStatus(status);
              setIsRadioStatusLoading(false);
              setError(null);
            });

            // Listen for now playing updates (song/artist information)
            newSocket.on('now-playing-update', (nowPlaying: { title?: string; artist?: string; album?: string }) => {
              setRadioStatus((prevStatus) => {
                if (!prevStatus) return prevStatus;
                return {
                  ...prevStatus,
                  nowPlaying: nowPlaying || null,
                };
              });
            });

    setSocket(newSocket);

    // Cleanup on unmount
    return () => {
      newSocket.close();
    };
  }, []);

  const contextValue: WebSocketContextType = {
    socket,
    isConnected,
    radioStatus,
    isRadioStatusLoading,
    error
  };

  return (
    <WebSocketContext.Provider value={contextValue}>
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocket = (): WebSocketContextType => {
  const context = useContext(WebSocketContext);
  if (context === undefined) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
};

export default WebSocketContext;
