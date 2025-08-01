import React from 'react';
import { motion } from 'framer-motion';
import { Zap, MessageCircle, User, Cpu, Shield, BarChart3 } from 'lucide-react';
import { features } from '../data/mockData';

const Features: React.FC = () => {
  const iconMap = {
    Zap,
    MessageCircle,
    User,
    Cpu,
    Shield,
    BarChart3
  };

  return (
    <section className="py-24 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">Powerful Features</h2>
          <p className="text-xl text-navy-300 max-w-4xl mx-auto font-medium leading-relaxed">
            Everything you need to make informed financial decisions with confidence and precision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            
            return (
              <motion.div
                key={index}
                className="group glass neomorphism rounded-3xl p-8 border border-white/10 hover:border-mint-400/30 transition-all duration-500 hover-lift"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Icon */}
                <motion.div
                  className="w-20 h-20 glass-mint rounded-2xl flex items-center justify-center mb-8 group-hover:animate-glow"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <IconComponent className="w-10 h-10 text-mint-400" />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-mint-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-navy-300 leading-relaxed group-hover:text-navy-200 transition-colors font-medium">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <motion.div
                  className="mt-8 h-1 bg-gradient-to-r from-mint-400 to-mint-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid md:grid-cols-4 gap-8 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { value: '99.9%', label: 'Uptime', color: 'mint' },
            { value: '<100ms', label: 'Response Time', color: 'blue' },
            { value: '50+', label: 'Data Sources', color: 'purple' },
            { value: '24/7', label: 'Support', color: 'yellow' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="glass neomorphism rounded-2xl p-8 border border-white/10 hover:border-mint-400/30 transition-all duration-300 hover-lift"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="text-4xl font-bold text-mint-400 mb-3"
                whileHover={{ scale: 1.1 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-navy-300 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;