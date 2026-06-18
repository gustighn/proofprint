import React from 'react';
import { useParams } from 'react-router-dom';

export const ProofDetail = () => {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="bg-white rounded-2xl shadow-md border border-border overflow-hidden">
        {/* Preview Area */}
        <div className="h-64 bg-gray-100 border-b border-border flex items-center justify-center">
           <span className="text-6xl text-gray-300">🖼️</span>
        </div>
        
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold font-heading mb-2">Sunset over Mount Bromo</h1>
              <p className="text-text-muted">by GABCD...XYZ • 12 Jun 2026 • Photo</p>
            </div>
            <div className="bg-green-50 border border-green-200 px-4 py-2 rounded-xl text-center">
              <div className="text-green-600 font-bold flex items-center gap-2 mb-1">
                <span>✅</span> Verified
              </div>
              <div className="text-2xl font-black text-green-700">94<span className="text-sm font-normal text-green-600">/100</span></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div>
              <h3 className="font-bold text-sm uppercase text-text-muted mb-4 tracking-wider">On-chain Data</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-muted">Content Hash</span>
                  <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">sha256:a3f9...c4d</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Transaction ID</span>
                  <a href="#" className="text-accent hover:underline font-mono text-xs">abc123...890</a>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Network</span>
                  <span className="font-medium">Stellar Testnet</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-bold text-sm uppercase text-text-muted mb-4 tracking-wider">HumanProof Metadata</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-muted">Creation Duration</span>
                  <span className="font-medium">47 mins</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Revisions</span>
                  <span className="font-medium">12x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">AI-Free Claim</span>
                  <span className="font-medium text-success">✅ Confirmed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <h3 className="font-bold text-sm uppercase text-text-muted mb-4 tracking-wider">WitnessNet</h3>
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-xl border border-border">
              <div className="flex items-center gap-3">
                <span className="text-2xl">👁️</span>
                <p className="font-medium">14 Witnesses have verified this work.</p>
              </div>
              <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium">
                Add Verification
              </button>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
             <h3 className="font-bold text-sm uppercase text-text-muted mb-4 tracking-wider">Embed Badge</h3>
             <div className="bg-gray-800 rounded-xl p-4 text-green-400 font-mono text-xs overflow-x-auto">
                {`<a href="https://proofprint.app/proof/${id}">\n  <img src="https://proofprint.app/badge/${id}.svg" alt="Verified by ProofPrint" />\n</a>`}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
