import React, { useState, useEffect } from 'react';
import { Routes, Route, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import AuthModal from './components/AuthModal';
import ChatInterface from './components/ChatInterface';
import Home from './components/Home';
import History from './components/History';

interface User {
  name: string;
  picture?: string;
  id?: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // Load user from localStorage or server
  useEffect(() => {
    const localUser = localStorage.getItem('user');
    if (localUser) {
      setUser(JSON.parse(localUser));
    }
    
    // Always check server for latest user state
    fetch(`${API_URL}/auth/user`, { credentials: 'include' })
      .then((res) => {
        if (!res.ok) throw new Error('Not logged in');
        return res.json();
      })
      .then((data) => {
        setUser({
          name: data.name,
          picture: data.picture,
          id: data.id,
        });
        localStorage.setItem('user', JSON.stringify({
          name: data.name,
          picture: data.picture,
          id: data.id,
        }));
      })
      .catch(() => {
        setUser(null);
        localStorage.removeItem('user');
      });
  }, [API_URL]);

  // Handle auth callback errors
  useEffect(() => {
    const error = searchParams.get('error');
    const message = searchParams.get('message');
    const auth = searchParams.get('auth');

    if (auth === 'success') {
      // Refresh user data after successful auth
      fetch(`${API_URL}/auth/user`, { credentials: 'include' })
        .then((res) => {
          if (res.ok) return res.json();
          throw new Error('Not logged in');
        })
        .then((data) => {
          setUser({
            name: data.name,
            picture: data.picture,
            id: data.id,
          });
          localStorage.setItem('user', JSON.stringify({
            name: data.name,
            picture: data.picture,
            id: data.id,
          }));
        })
        .catch(() => {
          setUser(null);
          localStorage.removeItem('user');
        });
      
      // Clean up URL
      setSearchParams({});
    }

    if (error) {
      let errorMessage = 'Authentication failed';
      if (error === 'duplicate_signup') {
        errorMessage = message || 'User already exists. Please login instead.';
      } else if (error === 'user_not_found') {
        errorMessage = message || 'User not found. Please signup first.';
      } else if (error === 'auth_failed') {
        errorMessage = 'Authentication failed. Please try again.';
      }
      
      alert(errorMessage);
      setSearchParams({});
    }
  }, [searchParams, API_URL, setSearchParams]);

  // Logout handler
  const handleLogout = async () => {
    try {
      const response = await fetch(`${API_URL}/auth/logout`, { 
        credentials: 'include',
        method: 'GET'
      });
      
      if (response.ok) {
        localStorage.removeItem('user');
        setUser(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        console.error('Logout failed:', response.statusText);
        localStorage.removeItem('user');
        setUser(null);
      }
    } catch (error) {
      console.error('Logout error:', error);
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  // OAuth login/signup
  const handleLoginClick = () => {
    window.location.href = `${API_URL}/auth/google/login`;
  };

  const handleSignupClick = () => {
    window.location.href = `${API_URL}/auth/google/signup`;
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
        user={user ? { name: user.name, picture: user.picture ?? '' } : null}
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

      <ChatInterface 
        user={user} 
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
      />

      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home onChatClick={() => setIsChatOpen(true)} />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </AnimatePresence>
    </motion.div>
  );
}

export default App;
