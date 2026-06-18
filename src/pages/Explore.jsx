import React from 'react';
import { Link } from 'react-router-dom';

const mockWorks = [
  { id: 'abc1234', title: 'Sunset over Mount Bromo', creator: 'GABCD...XYZ', score: 94, witnesses: 14, type: 'Photo' },
  { id: 'def5678', title: 'The Future of AI Architecture', creator: 'G1234...ABC', score: 82, witnesses: 8, type: 'Article' },
  { id: 'ghi9012', title: 'Lofi Chill Beats Vol 1', creator: 'GXYZ...789', score: 99, witnesses: 23, type: 'Music' }
];

export const Explore = () => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Explore Verified Works</h1>
          <p className="text-text-muted">Discover and verify human-made creations on the Stellar blockchain.</p>
        </div>
        <div className="flex gap-2">
          <input type="text" placeholder="Search by title, creator, or hash..." className="border border-border rounded-lg px-4 py-2 w-64 md:w-80" />
          <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg">Search</button>
        </div>
      </div>
      
      {/* Filters */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {['All', 'Photo', 'Article', 'Music', 'Code'].map(filter => (
          <button key={filter} className="px-4 py-1.5 rounded-full border border-border hover:border-primary text-sm font-medium whitespace-nowrap">
            {filter}
          </button>
        ))}
      </div>
      
      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockWorks.map(work => (
          <div key={work.id} className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-48 bg-gray-100 flex items-center justify-center">
              <span className="text-4xl text-gray-400">🖼️</span>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg truncate" title={work.title}>{work.title}</h3>
                <span className="bg-gray-100 text-xs px-2 py-1 rounded-md">{work.type}</span>
              </div>
              <p className="text-sm text-text-muted mb-4">by {work.creator}</p>
              
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1">
                  <div className="w-full bg-gray-200 rounded-full h-1.5 w-24">
                    <div className="bg-primary h-1.5 rounded-full" style={{ width: `${work.score}%` }}></div>
                  </div>
                  <span className="text-xs font-bold ml-1">{work.score}</span>
                </div>
                <span className="text-xs text-text-muted">{work.witnesses} Witnesses</span>
              </div>
              
              <div className="flex gap-2">
                <Link to={`/proof/${work.id}`} className="flex-1 text-center bg-gray-50 border border-border hover:bg-gray-100 px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                  Detail
                </Link>
                <Link to={`/witness`} className="flex-1 text-center bg-primary-light text-primary-dark hover:bg-primary hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                  Verify
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
