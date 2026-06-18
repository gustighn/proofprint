import React, { createContext, useState, useEffect } from 'react';
import { isConnected, getPublicKey } from "@stellar/freighter-api";

export const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [publicKey, setPublicKey] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const connected = await isConnected();
        if (connected) {
          const key = await getPublicKey();
          setPublicKey(key);
          setConnected(true);
        }
      } catch (error) {
        console.error("Freighter not available", error);
      }
    };
    checkConnection();
  }, []);

  const connect = async () => {
    try {
      const connected = await isConnected();
      if (connected) {
        const key = await getPublicKey();
        setPublicKey(key);
        setConnected(true);
      } else {
        alert("Please install Freighter wallet");
      }
    } catch (e) {
      console.error(e);
    }
  };

  const disconnect = () => {
    setPublicKey(null);
    setConnected(false);
  };

  return (
    <WalletContext.Provider value={{ publicKey, connected, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
};
