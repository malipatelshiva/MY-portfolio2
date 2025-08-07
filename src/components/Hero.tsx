import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Linkedin, Eye } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  ctas: string[];
}

const Hero: React.FC<HeroProps> = ({ title, subtitle, ctas }) => {
  const handleCTAClick = (cta: string) => {
    switch (cta) {
      case 'Portfolio':
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'Email':
        const email = 'malipatel.shivakumar@gmail.com';
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          window.location.href = `mailto:${email}`;
        }
        break;
      case 'LinkedIn':
        window.open('https://linkedin.com/in/malipatel-shivakumar', '_blank');
        break;
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl p-12 shadow-2xl border border-blue-200/20 relative overflow-hidden"
        >
          {/* Blue shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/10 to-transparent"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 4 }}
          />
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight relative z-10"
          >
            MALIPATEL SHIVAKUMAR
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-600 mb-4 font-medium relative z-10"
          >
            Full-Stack Developer | React.js + Node.js | AI Integration
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed relative z-10"
          >
            {subtitle}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10"
          >
            {ctas.map((cta, index) => {
              const icons = {
                'Portfolio': Eye,
                'Email': Mail,
                'LinkedIn': Linkedin
              };
              const Icon = icons[cta as keyof typeof icons];
              
              return (
                <motion.button
                  key={cta}
                  onClick={() => handleCTAClick(cta)}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`
                    px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center gap-3
                    ${index === 0 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25' 
                      : 'border-2 border-black text-black hover:bg-black hover:text-white'
                    }
                  `}
                >
                  <Icon size={20} />
                  {cta === 'Portfolio' ? 'View Portfolio' : 
                   cta === 'Email' ? 'Say Hello' : 
                   'Connect on LinkedIn'}
                  <ArrowRight size={16} />
                </motion.button>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;