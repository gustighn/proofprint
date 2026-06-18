import React from 'react';
import { useFreighter } from '../hooks/useFreighter';

export const Dashboard = () => {
  const { connected } = useFreighter();

  if (!connected) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Please connect your wallet to view dashboard</h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold font-heading mb-8">Creator Dashboard</h1>
      
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <p className="text-text-muted font-medium mb-1">Total Proofs</p>
          <h3 className="text-3xl font-bold">0</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <p className="text-text-muted font-medium mb-1">Total Witnesses</p>
          <h3 className="text-3xl font-bold">0</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
          <p className="text-text-muted font-medium mb-1">Total Earnings</p>
          <h3 className="text-3xl font-bold text-success">0 XLM</h3>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h2 className="text-xl font-bold">Your Works</h2>
          <button className="text-sm font-medium text-primary hover:text-primary-dark">View All</button>
        </div>
        <div className="p-12 text-center text-text-muted">
          <div className="text-4xl mb-4">📭</div>
          <p>You haven't anchored any works yet.</p>
        </div>
      </div>
    </div>
  );
};
