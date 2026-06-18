import React, { useState } from 'react';
import { useFreighter } from '../hooks/useFreighter';

export const CreateProof = () => {
  const [step, setStep] = useState(1);
  const { connected } = useFreighter();

  if (!connected) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
        <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mb-6">
          <span className="text-3xl">🔗</span>
        </div>
        <h2 className="text-2xl font-bold font-heading mb-2">Connect Wallet Required</h2>
        <p className="text-text-muted text-center max-w-md">
          You need to connect your Freighter wallet to create a ProofPrint and interact with the Stellar blockchain.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold font-heading mb-2">Create ProofPrint</h1>
      <p className="text-text-muted mb-8">Anchor your human-made work to the Stellar blockchain.</p>
      
      {/* Progress Bar */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className={`h-2 flex-1 rounded-full ${s <= step ? 'bg-primary' : 'bg-gray-200'}`} />
        ))}
      </div>

      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-border">
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Step 1: Upload Content</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:bg-gray-50 transition-colors cursor-pointer">
              <span className="text-4xl mb-4 block">📄</span>
              <p className="font-medium text-text">Drag & drop your file here</p>
              <p className="text-sm text-text-muted mt-1">or click to browse</p>
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={() => setStep(2)} className="bg-primary text-white px-6 py-2 rounded-lg font-medium">Next Step</button>
            </div>
          </div>
        )}
        
        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Step 2: Metadata</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input type="text" className="w-full border border-border rounded-lg p-2" placeholder="My Awesome Creation" />
              </div>
              <div className="flex items-center gap-2 mt-4 p-4 bg-primary-light rounded-lg border border-primary/20">
                <input type="checkbox" id="ai-free" className="w-5 h-5 text-primary accent-primary" />
                <label htmlFor="ai-free" className="font-medium text-primary-dark">I confirm this work was created entirely by a human without AI generation.</label>
              </div>
            </div>
            <div className="mt-6 flex justify-between">
              <button onClick={() => setStep(1)} className="px-6 py-2 rounded-lg font-medium border border-border">Back</button>
              <button onClick={() => setStep(3)} className="bg-primary text-white px-6 py-2 rounded-lg font-medium">Process Proof</button>
            </div>
          </div>
        )}
        
        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Step 3: HumanProof Validation</h2>
            <div className="bg-gray-50 p-6 rounded-lg font-mono text-sm space-y-2">
              <p>Analyzing context...</p>
              <p className="text-green-600">✓ Generating SHA-256 hash</p>
              <p className="text-green-600">✓ Capturing device fingerprint</p>
              <p className="text-green-600">✓ Estimating creation effort</p>
            </div>
            <div className="mt-6 flex justify-between">
              <button onClick={() => setStep(2)} className="px-6 py-2 rounded-lg font-medium border border-border">Back</button>
              <button onClick={() => setStep(4)} className="bg-primary text-white px-6 py-2 rounded-lg font-medium">Review & Anchor</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Step 4: Anchor to Stellar</h2>
            <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg mb-6">
              <p className="text-sm text-blue-800">
                You are about to sign a transaction with your Freighter wallet to anchor this proof on the Stellar testnet.
                Estimated fee: ~0.00001 XLM.
              </p>
            </div>
            <div className="mt-6 flex justify-between">
              <button onClick={() => setStep(3)} className="px-6 py-2 rounded-lg font-medium border border-border">Back</button>
              <button className="bg-primary text-white px-6 py-2 rounded-lg font-medium">Sign & Submit</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
