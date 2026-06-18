import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-surface border-t border-border py-8 px-6 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="font-heading font-bold text-lg text-primary-dark">ProofPrint</span>
          <span className="text-sm text-text-muted">© {new Date().getFullYear()}</span>
        </div>
        <p className="text-sm text-text-muted">
          The internet's trust layer for human-made work. Built on Stellar.
        </p>
      </div>
    </footer>
  );
};
