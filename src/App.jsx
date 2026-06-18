import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './context/WalletContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Pages
import { Home } from './pages/Home';
import { CreateProof } from './pages/CreateProof';
import { Dashboard } from './pages/Dashboard';
import { Explore } from './pages/Explore';
import { Witness } from './pages/Witness';
import { Earnings } from './pages/Earnings';
import { ProofDetail } from './pages/ProofDetail';

function App() {
  return (
    <WalletProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-bg font-body">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/create" element={<CreateProof />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/witness" element={<Witness />} />
              <Route path="/earnings" element={<Earnings />} />
              <Route path="/proof/:id" element={<ProofDetail />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </WalletProvider>
  );
}

export default App;
