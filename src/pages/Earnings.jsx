import React from 'react';
import { useFreighter } from '../hooks/useFreighter';

export const Earnings = () => {
  const { connected } = useFreighter();

  if (!connected) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Please connect your wallet to view earnings</h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold font-heading mb-8">ProofEconomy Earnings</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-gradient-to-br from-primary-dark to-primary p-6 rounded-2xl text-white shadow-md">
          <p className="opacity-80 text-sm font-medium mb-1">Total Earnings</p>
          <h3 className="text-3xl font-bold">42.5 XLM</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-border">
          <p className="text-text-muted text-sm font-medium mb-1">This Month</p>
          <h3 className="text-2xl font-bold">8.2 XLM</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-border">
          <p className="text-text-muted text-sm font-medium mb-1">Total Embeds</p>
          <h3 className="text-2xl font-bold">847</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-border">
          <p className="text-text-muted text-sm font-medium mb-1">Pending Withdraw</p>
          <div className="flex justify-between items-end">
            <h3 className="text-2xl font-bold text-primary">3.1 XLM</h3>
            <button className="text-xs bg-primary text-white px-2 py-1 rounded font-medium hover:bg-primary-dark">Withdraw</button>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-xl font-bold">Transaction History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-border text-xs uppercase text-text-muted">
              <tr>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Work</th>
                <th className="px-6 py-3 font-medium">Source (Domain)</th>
                <th className="px-6 py-3 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { date: '2026-06-12', work: 'Sunset over Mount Bromo', source: 'blog.travel.com', amount: '+0.1 XLM' },
                { date: '2026-06-11', work: 'The Future of AI Architecture', source: 'tech-news.net', amount: '+0.1 XLM' },
                { date: '2026-06-10', work: 'Sunset over Mount Bromo', source: 'photography.id', amount: '+0.1 XLM' },
              ].map((tx, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-text-muted">{tx.date}</td>
                  <td className="px-6 py-4 text-sm font-medium">{tx.work}</td>
                  <td className="px-6 py-4 text-sm text-accent">{tx.source}</td>
                  <td className="px-6 py-4 text-sm font-bold text-success text-right">{tx.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
