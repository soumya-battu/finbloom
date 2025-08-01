import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Users } from 'lucide-react';
import { teamMembers } from '../data/mockData';

const Team: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-navy-900 to-navy-800">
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
              <Users className="w-10 h-10 text-mint-400" />
            </div>
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">Meet Our Team</h2>
          <p className="text-xl text-navy-300 max-w-4xl mx-auto mb-12 font-medium leading-relaxed">
            A passionate team of 5 dedicated professionals building the future of financial intelligence 
            with cutting-edge technology and innovative solutions.
          </p>
          
          {/* Tech Stack */}
          <motion.div
            className="glass neomorphism rounded-3xl p-8 max-w-5xl mx-auto border border-mint-400/20"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-mint-400 mb-6">Our Technology Stack</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['MongoDB', 'Express.js', 'React', 'Node.js', 'AI Agents', 'Data Modules', 'OpenAI GPT', 'Real-time APIs'].map((tech, index) => (
                <motion.span
                  key={index}
                  className="glass-mint px-6 py-3 rounded-2xl text-sm font-semibold text-white neomorphism hover-lift"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="group glass neomorphism rounded-3xl p-8 border border-white/10 hover:border-mint-400/30 transition-all duration-500 hover-lift text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Profile Image */}
              <motion.div
                className="relative mb-8"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-mint-400/30 group-hover:border-mint-400 transition-colors">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-mint-600/20 to-transparent rounded-full"></div>
              </motion.div>

              {/* Content */}
              <div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-mint-400 transition-colors">
                  {member.name}
                </h3>
                <p className="text-navy-300 text-sm mb-6 leading-relaxed font-medium">
                  {member.role}
                </p>

                {/* Social Links */}
                <div className="flex justify-center gap-4">
                  {member.linkedin && (
                    <motion.a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 glass-mint rounded-2xl flex items-center justify-center transition-all duration-300 hover-lift group/link"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Linkedin className="w-5 h-5 text-mint-400 group-hover/link:text-white transition-colors" />
                    </motion.a>
                  )}
                  {member.github && (
                    <motion.a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 glass rounded-2xl flex items-center justify-center transition-all duration-300 hover-lift group/link"
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github className="w-5 h-5 text-navy-300 group-hover/link:text-white transition-colors" />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Info */}
        <motion.div
          className="glass neomorphism rounded-3xl p-10 text-white text-center border border-mint-400/20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold mb-8 text-gradient-mint">Project Timeline & Goals</h3>
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {[
              { value: '6 Months', label: 'Development Timeline', color: 'mint' },
              { value: 'MVP Ready', label: 'Current Status', color: 'blue' },
              { value: 'Q2 2025', label: 'Launch Target', color: 'purple' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-4xl font-bold text-mint-400 mb-3">{item.value}</div>
                <div className="text-navy-300 font-medium">{item.label}</div>
              </motion.div>
            ))}
          </div>
          <p className="text-lg text-navy-200 max-w-4xl mx-auto font-medium leading-relaxed">
            Our mission is to democratize financial intelligence by making advanced AI-powered market analysis 
            accessible to everyone, from individual investors to financial institutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;