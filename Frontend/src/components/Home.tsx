import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import LiveFinancialOverview from './LiveFinancialOverview';
import HowItWorks from './HowItWorks';
import Features from './Features';
import Team from './Team';
import ContactSection from './ContactSection';

interface HomeProps {
  onChatClick: () => void;
}

const Home: React.FC<HomeProps> = ({ onChatClick }) => {
  return (
    <>
      <main>
        <div id="home">
          <HeroSection onChatClick={onChatClick} />
        </div>

        <div id="about">
          <AboutSection />
        </div>

        <LiveFinancialOverview onChatClick={onChatClick} />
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
    </>
  );
};

export default Home;

