/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NebulaBackground from './components/NebulaBackground';

// Pages
import Home from './pages/Home';
import Play from './pages/Play';
import Features from './pages/Features';
import Economy from './pages/Economy';
import Store from './pages/Store';
import Community from './pages/Community';
import Leaderboards from './pages/Leaderboards';
import Rules from './pages/Rules';
import Team from './pages/Team';

// Placeholder Pages for the rest
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center">
    <h1 className="text-5xl font-bold mb-6">{title}</h1>
    <p className="text-white/60 text-lg max-w-xl">
      This page is currently under development. Check back soon for more updates on WaterMC!
    </p>
  </div>
);

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/play" element={<Play />} />
        <Route path="/features" element={<Features />} />
        <Route path="/economy" element={<Economy />} />
        <Route path="/store" element={<Store />} />
        <Route path="/community" element={<Community />} />
        <Route path="/leaderboards" element={<Leaderboards />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/team" element={<Team />} />
        <Route path="/blog" element={<PlaceholderPage title="Latest News" />} />
        <Route path="/support" element={<PlaceholderPage title="Support" />} />
        <Route path="/faq" element={<PlaceholderPage title="FAQ" />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen">
        <NebulaBackground />
        <Navbar />
        <main>
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
