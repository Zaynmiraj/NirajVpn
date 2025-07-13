import React, { createContext, useContext, useState, useEffect } from 'react';
import { VPN_SERVERS } from '@/utils/constants';

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected';

type VpnContextType = {
  connectionStatus: ConnectionStatus;
  selectedServer: typeof VPN_SERVERS[0] | null;
  isPremium: boolean;
  bytesTransferred: number;
  connectionTime: number;
  connect: (serverId: string) => void;
  disconnect: () => void;
  togglePremium: () => void;
};

const VpnContext = createContext<VpnContextType | undefined>(undefined);

// Simulated interval IDs for connection time and data transfer
let connectionTimeInterval: NodeJS.Timeout | null = null;
let dataTransferInterval: NodeJS.Timeout | null = null;

export function VpnProvider({ children }: { children: React.ReactNode }) {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected');
  const [selectedServer, setSelectedServer] = useState<typeof VPN_SERVERS[0] | null>(null);
  const [isPremium, setIsPremium] = useState(false);
  const [bytesTransferred, setBytesTransferred] = useState(0);
  const [connectionTime, setConnectionTime] = useState(0);

  // Clean up intervals when component unmounts
  useEffect(() => {
    return () => {
      if (connectionTimeInterval) {
        clearInterval(connectionTimeInterval);
      }
      if (dataTransferInterval) {
        clearInterval(dataTransferInterval);
      }
    };
  }, []);

  const connect = (serverId: string) => {
    const server = VPN_SERVERS.find(s => s.id === serverId);
    
    if (!server) return;
    
    // Check if server is premium and user doesn't have premium
    if (server.premium && !isPremium) {
      // We could show an upgrade prompt here
      return;
    }

    setSelectedServer(server);
    setConnectionStatus('connecting');
    
    // Simulate connection delay
    setTimeout(() => {
      setConnectionStatus('connected');
      
      // Start tracking connection time
      if (connectionTimeInterval) {
        clearInterval(connectionTimeInterval);
      }
      
      connectionTimeInterval = setInterval(() => {
        setConnectionTime(prev => prev + 1);
      }, 1000);
      
      // Start simulating data transfer
      if (dataTransferInterval) {
        clearInterval(dataTransferInterval);
      }
      
      dataTransferInterval = setInterval(() => {
        setBytesTransferred(prev => prev + Math.floor(Math.random() * 50000));
      }, 1000);
    }, 2000);
  };

  const disconnect = () => {
    setConnectionStatus('disconnected');
    
    // Clear intervals
    if (connectionTimeInterval) {
      clearInterval(connectionTimeInterval);
      connectionTimeInterval = null;
    }
    
    if (dataTransferInterval) {
      clearInterval(dataTransferInterval);
      dataTransferInterval = null;
    }
    
    // Reset stats after disconnection
    setConnectionTime(0);
    setBytesTransferred(0);
  };

  const togglePremium = () => {
    setIsPremium(prev => !prev);
  };

  return (
    <VpnContext.Provider
      value={{
        connectionStatus,
        selectedServer,
        isPremium,
        bytesTransferred,
        connectionTime,
        connect,
        disconnect,
        togglePremium,
      }}
    >
      {children}
    </VpnContext.Provider>
  );
}

export function useVpn() {
  const context = useContext(VpnContext);
  if (context === undefined) {
    throw new Error('useVpn must be used within a VpnProvider');
  }
  return context;
}