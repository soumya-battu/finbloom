import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Eye, EyeOff, Github, Chrome } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'signup';
  onSwitchMode: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, mode, onSwitchMode }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Auth submission:', { mode, formData });
    onClose();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Google OAuth Redirect
  const handleGoogleLogin = () => {
    // window.location.href = "https://finbloom1.onrender.com/auth/google";
    window.location.href = "http://localhost:5000/auth/google";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-navy-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            {/* Modal */}
            <motion.div
              className="glass-dark backdrop-blur-xl rounded-3xl p-8 w-full max-w-md border border-white/10 relative"
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <motion.button
                onClick={onClose}
                className="absolute top-6 right-6 glass w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className="w-5 h-5 text-white" />
              </motion.button>

              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  className="w-16 h-16 glass-mint rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <User className="w-8 h-8 text-mint-400" />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="text-navy-300">
                  {mode === 'login'
                    ? 'Sign in to access your financial dashboard'
                    : 'Join FinBloom for AI-powered financial insights'
                  }
                </p>
              </div>

              {/* Social Login */}
              <div className="space-y-3 mb-6">
                <motion.button
                  onClick={handleGoogleLogin}
                  className="w-full glass border border-white/10 hover:border-white/20 p-4 rounded-xl flex items-center justify-center gap-3 text-white font-medium transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Chrome className="w-5 h-5" />
                  Continue with Google
                </motion.button>
                <motion.button
                  className="w-full glass border border-white/10 hover:border-white/20 p-4 rounded-xl flex items-center justify-center gap-3 text-white font-medium transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Github className="w-5 h-5" />
                  Continue with GitHub
                </motion.button>
              </div>

              {/* Divider */}
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-navy-900 text-navy-400">or continue with email</span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === 'signup' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-navy-400" />
                      <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full glass border border-white/10 focus:border-mint-400/50 rounded-xl pl-12 pr-4 py-4 text-white placeholder-navy-400 bg-transparent transition-all duration-300 focus:outline-none"
                        required
                      />
                    </div>
                  </motion.div>
                )}

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-navy-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full glass border border-white/10 focus:border-mint-400/50 rounded-xl pl-12 pr-4 py-4 text-white placeholder-navy-400 bg-transparent transition-all duration-300 focus:outline-none"
                    required
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-navy-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full glass border border-white/10 focus:border-mint-400/50 rounded-xl pl-12 pr-12 py-4 text-white placeholder-navy-400 bg-transparent transition-all duration-300 focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-navy-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {mode === 'signup' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-navy-400" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full glass border border-white/10 focus:border-mint-400/50 rounded-xl pl-12 pr-4 py-4 text-white placeholder-navy-400 bg-transparent transition-all duration-300 focus:outline-none"
                        required
                      />
                    </div>
                  </motion.div>
                )}

                {mode === 'login' && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 text-navy-300">
                      <input type="checkbox" className="rounded border-white/10" />
                      Remember me
                    </label>
                    <button type="button" className="text-mint-400 hover:text-mint-300 transition-colors">
                      Forgot password?
                    </button>
                  </div>
                )}

                <motion.button
                  type="submit"
                  className="w-full glass-mint text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover-lift"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                </motion.button>
              </form>

              {/* Switch Mode */}
              <div className="text-center mt-6">
                <span className="text-navy-300">
                  {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                </span>
                <button
                  onClick={onSwitchMode}
                  className="text-mint-400 hover:text-mint-300 font-medium transition-colors"
                >
                  {mode === 'login' ? 'Sign up' : 'Sign in'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;