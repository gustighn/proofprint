import { useContext } from 'react';
import { WalletContext } from '../context/WalletContext';

export function useFreighter() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useFreighter must be used within a WalletProvider');
  }
  return context;
}
