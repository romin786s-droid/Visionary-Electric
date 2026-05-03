import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';

import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Reviews from './pages/Reviews';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-white text-slate-800 selection:bg-brand-red selection:text-white">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/reviews" element={<Reviews />} />
          </Routes>
        </main>

        {/* Floating Mobile Call Button */}
        <a 
          href="tel:778-302-0002" 
          className="fixed bottom-6 right-6 z-50 lg:hidden bg-brand-red text-white p-4 rounded-none shadow-2xl flex items-center justify-center animate-bounce hover:animate-none border-2 border-transparent hover:bg-brand-red-dark transition-all"
          aria-label="Call Now"
        >
          <Phone size={28} className="fill-current" />
        </a>

        <Footer />
      </div>
    </Router>
  );
}
