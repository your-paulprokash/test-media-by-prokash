import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Clients from './components/Clients';
import Growth from './components/Growth';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AllProjects from './components/AllProjects';

// Landing Page Component
const Home = () => (
  <>
    <Hero />
    <Clients />
    <Services />
    <Growth />
    <Projects />
    <Testimonials />
    <FAQ />
  </>
);

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-black text-slate-50 selection:bg-primary-500 selection:text-white font-sans">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<AllProjects />} />
            {/* Fallback route to ensure content always loads */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;