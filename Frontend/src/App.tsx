

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navigation from './components/Navigation';
import AuthModal from './components/AuthModal';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import LiveFinancialOverview from './components/LiveFinancialOverview';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Team from './components/Team';
import ContactSection from './components/ContactSection';

interface User {
  name: string;
  picture?: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // Load user from localStorage or server
  useEffect(() => {
    const localUser = localStorage.getItem('user');
    if (localUser) {
      setUser(JSON.parse(localUser));
    } else {
      fetch('https://finbloom1-frontend.onrender.com/auth/google/callback/auth/user', { credentials: 'include' })
        .then((res) => {
          if (!res.ok) throw new Error('Not logged in');
          return res.json();
        })
        .then((data) => {
          setUser(data);
          localStorage.setItem('user', JSON.stringify(data));
        })
        .catch(() => {
          setUser(null);
          localStorage.removeItem('user');
        });
    }
  }, []);

  // ✅ Updated Logout handler
  const handleLogout = async () => {
    await fetch('https://finbloom1-frontend.onrender.com/logout', { credentials: 'include' });//logic for logout from the app
    localStorage.removeItem('user');
    setUser(null);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // 👈 Scroll to top after logout
  };

  // OAuth login/signup
  const handleLoginClick = () => {
    window.location.href = `https://finbloom1-frontend.onrender.com/auth/google?prompt=select_account`;
  };

  const handleSignupClick = () => {
    window.location.href = 'https://finbloom1-frontend.onrender.com/auth/google?prompt=select_account';
  };

  const handleSwitchAuthMode = () => {
    setAuthMode((prevMode) => (prevMode === 'login' ? 'signup' : 'login'));
  };

  return (
    <motion.div
      className="min-h-screen bg-navy-900"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Navigation
        user={user}
        onLoginClick={handleLoginClick}
        onSignupClick={handleSignupClick}
        onLogout={handleLogout}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        onSwitchMode={handleSwitchAuthMode}
      />

      <main>
        <div id="home">
          <HeroSection />
        </div>

        <div id="about">
          <AboutSection />
        </div>

        <LiveFinancialOverview />
        <HowItWorks />

        <div id="features">
          <Features />
        </div>

        <div id="team">
          <Team />
        </div>

        <ContactSection />
      </main>

      <footer className="bg-navy-900 text-white py-16 border-t border-mint-400/20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold mb-6 text-gradient-mint">FinBloom</h3>
            <p className="text-navy-300 max-w-3xl mx-auto text-lg font-medium leading-relaxed">
              Empowering financial decisions with real-time AI intelligence.
              Built for the future of finance.
            </p>
          </motion.div>

          <div className="border-t border-navy-700 pt-8">
            <p className="text-navy-400 text-sm font-medium">
              © 2025 FinBloom. Built with React, TypeScript, and cutting-edge AI technology.
            </p>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}

export default App;
