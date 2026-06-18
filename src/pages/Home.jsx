import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-bold font-heading text-text mb-6">
          The internet's <span className="text-primary">trust layer</span> for human-made work.
        </h1>
        <p className="text-xl text-text-muted mb-10">
          In the era of AI, prove your content is human-made. Verify ownership from the first second, 
          and monetize through automated micro-royalties on the Stellar blockchain.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/create" className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
            Create ProofPrint
          </Link>
          <Link to="/explore" className="bg-white border-2 border-border hover:border-primary text-text px-8 py-3 rounded-lg font-bold text-lg transition-all">
            Explore Works
          </Link>
        </div>
      </div>
      
      {/* Feature grid placeholder */}
      <div className="mt-24 grid md:grid-cols-3 gap-8 max-w-6xl w-full">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
          <div className="w-12 h-12 bg-primary-light text-primary rounded-xl flex items-center justify-center mb-4 text-2xl">🔒</div>
          <h3 className="text-xl font-bold font-heading mb-2">Immutable Verification</h3>
          <p className="text-text-muted">Anchor your creation process metadata to Stellar for permanent, tamper-proof verification.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 text-2xl">👁️</div>
          <h3 className="text-xl font-bold font-heading mb-2">WitnessNet Consensus</h3>
          <p className="text-text-muted">A decentralized network of human verifiers ensures authenticity and earns XLM rewards.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4 text-2xl">💰</div>
          <h3 className="text-xl font-bold font-heading mb-2">Micro-Royalty Streams</h3>
          <p className="text-text-muted">Automatically earn XLM every time your verified work is embedded on another website.</p>
        </div>
      </div>
    </div>
  );
};
