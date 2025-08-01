import React from 'react';
import { motion } from 'framer-motion';
import { Download, Database, Brain, MessageSquare, ArrowRight } from 'lucide-react';
import { workSteps } from '../data/mockData';

const HowItWorks: React.FC = () => {
  const iconMap = {
    Download,
    Database,
    Brain,
    MessageSquare
  };

  return (
    <section className="py-24 bg-gradient-to-b from-navy-900 to-navy-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">How It Works</h2>
          <p className="text-xl text-navy-300 max-w-4xl mx-auto font-medium leading-relaxed">
            Our cutting-edge platform combines real-time data processing with advanced AI to deliver 
            unprecedented financial intelligence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 items-center mb-20">
          {workSteps.map((step, index) => {
            const IconComponent = iconMap[step.icon as keyof typeof iconMap];
            
            return (
              <React.Fragment key={index}>
                <motion.div
                  className="group text-center"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  {/* Icon Container */}
                  <motion.div
                    className="relative mb-8"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-24 h-24 glass-mint neomorphism rounded-3xl mx-auto flex items-center justify-center group-hover:animate-glow transition-all duration-300">
                      <IconComponent className="w-12 h-12 text-mint-400" />
                    </div>
                    
                    {/* Step Number */}
                    <motion.div
                      className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-mint-400 to-mint-600 text-navy-900 rounded-full flex items-center justify-center text-sm font-bold shadow-xl"
                      whileHover={{ scale: 1.2 }}
                    >
                      {index + 1}
                    </motion.div>
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-mint-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-navy-300 leading-relaxed font-medium">
                    {step.description}
                  </p>
                </motion.div>

                {/* Arrow between steps */}
                {index < workSteps.length - 1 && (
                  <motion.div
                    className="hidden md:flex justify-center"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      animate={{ x: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <ArrowRight className="w-8 h-8 text-mint-400/60" />
                    </motion.div>
                  </motion.div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass neomorphism rounded-3xl p-10 text-white max-w-4xl mx-auto border border-mint-400/20">
            <motion.h3
              className="text-3xl font-bold mb-6 text-gradient-mint"
              whileHover={{ scale: 1.05 }}
            >
              Ready to Experience the Future of Finance?
            </motion.h3>
            <p className="text-navy-200 mb-8 text-lg font-medium">
              Join thousands of traders and investors using FinBloom for smarter decisions.
            </p>
            <motion.button
              className="glass-mint px-10 py-4 rounded-2xl font-bold text-lg hover-lift neomorphism transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;