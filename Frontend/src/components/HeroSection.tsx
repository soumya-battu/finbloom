import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, MessageCircle, BarChart3, Sparkles, History } from 'lucide-react';

interface HeroSectionProps {
  onChatClick?: () => void;
  onLiveClick?: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onChatClick, onLiveClick }) => {
  const navigate = useNavigate();

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-mint-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Glassmorphism Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 glass rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-48 h-48 glass-mint rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <TrendingUp className="w-8 h-8 text-mint-400 opacity-60" />
        </motion.div>
        <motion.div
          className="absolute top-1/3 right-1/4"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        >
          <BarChart3 className="w-6 h-6 text-mint-300 opacity-60" />
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 left-1/3"
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        >
          <Sparkles className="w-7 h-7 text-mint-500 opacity-60" />
        </motion.div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight">
            Real-Time Financial
            <span className="block text-gradient-mint font-extrabold">
              Intelligence.
            </span>
            <span className="block text-gradient-mint font-extrabold">
              Powered by AI.
            </span>
          </h1>
        </motion.div>

        {/* Subtext */}
        <motion.p
          className="text-xl md:text-2xl text-navy-200 mb-12 max-w-4xl mx-auto leading-relaxed font-medium"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          FinBloom connects live market data with advanced language models to give you 
          <span className="text-mint-400 font-semibold"> instant, accurate insights</span>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center flex-wrap"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <motion.button
            onClick={onChatClick}
            className="group glass-mint hover:bg-mint-500/20 text-white px-10 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 flex items-center gap-3 hover-lift neomorphism"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle className="w-6 h-6 group-hover:animate-pulse" />
            Try the Chat
          </motion.button>
          
          <motion.button
            onClick={onLiveClick}
            className="group glass border-2 border-mint-400/30 hover:border-mint-400/60 text-mint-400 hover:text-white px-10 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 flex items-center gap-3 hover-lift"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <BarChart3 className="w-6 h-6 group-hover:animate-pulse" />
            See Live Market Updates
          </motion.button>

          <motion.button
            onClick={() => navigate('/history')}
            className="group glass border-2 border-mint-400/30 hover:border-mint-400/60 text-mint-400 hover:text-white px-10 py-5 rounded-2xl text-lg font-semibold transition-all duration-300 flex items-center gap-3 hover-lift"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <History className="w-6 h-6 group-hover:animate-pulse" />
            View Chat History
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 glass rounded-full flex justify-center border border-mint-400/30">
            <motion.div
              className="w-1 h-3 bg-mint-400 rounded-full mt-2"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;