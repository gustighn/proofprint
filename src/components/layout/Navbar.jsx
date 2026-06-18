import React from 'react';
import { Link } from 'react-router-dom';
import { useFreighter } from '../../hooks/useFreighter';

export const Navbar = () => {
  const { publicKey, connected, connect, disconnect } = useFreighter();

  const truncateAddress = (addr) => {
    if (!addr) return '';
    return `${addr.substring(0, 5)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <nav className="bg-surface border-b border-border py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-white font-bold font-heading">
            P
          </div>
          <span className="font-heading font-bold text-xl text-primary-dark">ProofPrint</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6">
          <Link to="/explore" className="text-text hover:text-primary transition-colors">Explore</Link>
          <Link to="/witness" className="text-text hover:text-primary transition-colors">WitnessNet</Link>
          <Link to="/create" className="text-text hover:text-primary transition-colors">Create Proof</Link>
        </div>

        <div>
          {!connected ? (
            <button 
              onClick={connect}
              className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Connect Wallet
            </button>
          ) : (
            <div className="flex items-center gap-4">
              <span className="bg-primary-light text-primary-dark px-2 py-1 rounded text-xs font-semibold uppercase">
                Testnet
              </span>
              <div className="relative group cursor-pointer">
                <div className="flex items-center gap-2 bg-gray-50 border border-border px-3 py-1.5 rounded-full">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-accent to-primary"></div>
                  <span className="text-sm font-medium font-mono">{truncateAddress(publicKey)}</span>
                </div>
                <div className="absolute right-0 mt-2 w-48 bg-white border border-border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200">
                  <Link to="/dashboard" className="block px-4 py-2 text-sm text-text hover:bg-gray-50 rounded-t-lg">Dashboard</Link>
                  <Link to="/earnings" className="block px-4 py-2 text-sm text-text hover:bg-gray-50">Earnings</Link>
                  <button onClick={disconnect} className="w-full text-left px-4 py-2 text-sm text-danger hover:bg-red-50 rounded-b-lg">
                    Disconnect
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
