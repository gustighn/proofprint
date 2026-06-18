import React from 'react';
import { useFreighter } from '../hooks/useFreighter';

export const Witness = () => {
  const { connected } = useFreighter();

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-heading mb-4">WitnessNet</h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto">
          Review proofs submitted by creators, verify their authenticity as human-made, and earn XLM rewards for accurate consensus.
        </p>
      </div>

      {!connected && (
        <div className="bg-primary-light border border-primary/20 p-6 rounded-xl text-center mb-12">
          <h3 className="font-bold text-primary-dark mb-2">Connect Wallet to Participate</h3>
          <p className="text-sm text-primary mb-4">You need a connected Freighter wallet to sign verification transactions and receive rewards.</p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold font-heading mb-4">Awaiting Verification</h2>
          
          {/* Mock pending works */}
          {[1, 2].map((i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-border flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-48 h-32 bg-gray-100 rounded-xl flex items-center justify-center text-3xl">🖼️</div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg mb-1">Cyberpunk City Sketch</h3>
                  <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded font-medium">Needs 3 more</span>
                </div>
                <p className="text-sm text-text-muted mb-4">Creator claims 2 hours effort. 0 revisions detected.</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 py-2 rounded-lg text-sm font-bold transition-colors">✅ Human-made</button>
                  <button className="flex-1 bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 py-2 rounded-lg text-sm font-bold transition-colors">🤖 AI Suspected</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-bold font-heading mb-4">Leaderboard</h2>
          <div className="bg-white rounded-2xl border border-border overflow-hidden">
            <div className="p-4 border-b border-border bg-gray-50 flex justify-between text-xs font-bold text-text-muted uppercase tracking-wider">
              <span>Witness</span>
              <span>Score</span>
            </div>
            {[
              { rank: 1, address: 'GXYZ...829', score: '99%', earned: '142 XLM' },
              { rank: 2, address: 'GABC...112', score: '97%', earned: '98 XLM' },
              { rank: 3, address: 'G789...444', score: '94%', earned: '45 XLM' },
            ].map((w) => (
              <div key={w.rank} className="p-4 border-b border-border flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <span className={`font-bold w-5 text-center ${w.rank === 1 ? 'text-yellow-500' : 'text-gray-400'}`}>#{w.rank}</span>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent"></div>
                  <div>
                    <p className="font-medium text-sm">{w.address}</p>
                    <p className="text-xs text-text-muted">{w.earned}</p>
                  </div>
                </div>
                <div className="font-bold text-primary">{w.score}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
