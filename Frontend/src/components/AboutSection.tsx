import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, Award, TrendingUp, Brain } from 'lucide-react';

const AboutSection: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To democratize financial intelligence by making advanced AI-powered market analysis accessible to everyone, from individual investors to financial institutions.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We leverage cutting-edge AI technology and real-time data processing to provide unprecedented insights into financial markets.'
    },
    {
      icon: Users,
      title: 'User-Centric',
      description: 'Every feature is designed with our users in mind, ensuring intuitive interfaces and actionable insights that drive better decisions.'
    }
  ];

  const stats = [
    { value: '99.9%', label: 'Accuracy Rate', icon: Target },
    { value: '<100ms', label: 'Response Time', icon: TrendingUp },
    { value: '50+', label: 'Data Sources', icon: Brain },
    { value: '24/7', label: 'Availability', icon: Award }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-navy-900 to-navy-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="flex justify-center mb-8"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <div className="w-20 h-20 glass-mint neomorphism rounded-3xl flex items-center justify-center">
              <Brain className="w-10 h-10 text-mint-400" />
            </div>
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">About FinBloom</h2>
          <p className="text-xl text-navy-300 max-w-4xl mx-auto font-medium leading-relaxed">
            We're revolutionizing financial decision-making through the power of artificial intelligence 
            and real-time market data integration.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          className="glass neomorphism rounded-3xl p-12 mb-20 border border-white/10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Our Story</h3>
              <p className="text-navy-300 text-lg leading-relaxed mb-6">
                FinBloom was born from a simple observation: financial markets generate massive amounts of data, 
                but most people lack the tools to transform this data into actionable insights.
              </p>
              <p className="text-navy-300 text-lg leading-relaxed mb-6">
                Our team of passionate developers and financial experts came together to bridge this gap, 
                creating an AI-powered platform that makes sophisticated financial analysis accessible to everyone.
              </p>
              <p className="text-navy-300 text-lg leading-relaxed">
                Today, FinBloom processes real-time data from over 50 sources, providing instant, 
                accurate insights through natural language conversations.
              </p>
            </div>
            
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="glass-mint rounded-3xl p-8 text-center">
                <div className="text-6xl font-bold text-white mb-4">2025</div>
                <div className="text-xl text-mint-400 font-semibold mb-2">Founded</div>
                <div className="text-navy-200">Building the future of finance</div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <motion.div
                key={index}
                className="glass neomorphism rounded-3xl p-8 border border-white/10 hover:border-mint-400/30 transition-all duration-500 hover-lift text-center"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="w-20 h-20 glass-mint rounded-2xl mx-auto mb-6 flex items-center justify-center"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <IconComponent className="w-10 h-10 text-mint-400" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-navy-300 leading-relaxed font-medium">{value.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <motion.div
          className="grid md:grid-cols-4 gap-8 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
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
                  className="w-16 h-16 glass-mint rounded-xl mx-auto mb-4 flex items-center justify-center"
                  whileHover={{ rotate: 10 }}
                >
                  <IconComponent className="w-8 h-8 text-mint-400" />
                </motion.div>
                <motion.div
                  className="text-4xl font-bold text-mint-400 mb-3"
                  whileHover={{ scale: 1.1 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-navy-300 font-medium">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Vision */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="glass neomorphism rounded-3xl p-12 text-white max-w-4xl mx-auto border border-mint-400/20">
            <motion.h3
              className="text-3xl font-bold mb-6 text-gradient-mint"
              whileHover={{ scale: 1.05 }}
            >
              Our Vision for the Future
            </motion.h3>
            <p className="text-navy-200 mb-8 text-lg font-medium leading-relaxed">
              We envision a world where every financial decision is informed by real-time AI intelligence, 
              where market complexity is simplified through natural conversation, and where financial success 
              is accessible to everyone, regardless of their background or experience level.
            </p>
            <motion.button
              className="glass-mint px-10 py-4 rounded-2xl font-bold text-lg hover-lift neomorphism transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join Our Journey
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;