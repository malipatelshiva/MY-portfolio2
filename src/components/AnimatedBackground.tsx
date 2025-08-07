import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedBackgroundProps {
  type: 'abstract-black';
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ type }) => {
  if (type === 'abstract-black') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-blue-900">
        {/* Blue shine particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-60"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              scale: 0
            }}
            animate={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              scale: [0, 1, 0]
            }}
            transition={{ 
              duration: 4 + Math.random() * 4, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
          />
        ))}

        {/* Floating geometric shapes with blue glow */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`shape-${i}`}
            className="absolute"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              rotate: 0,
              opacity: 0.3
            }}
            animate={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              rotate: 360,
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{ 
              duration: 15 + Math.random() * 10, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            <div
              className={`w-${3 + Math.floor(Math.random() * 6)} h-${3 + Math.floor(Math.random() * 6)} 
                ${Math.random() > 0.5 ? 'bg-blue-400/20 shadow-lg shadow-blue-400/50' : 'border-2 border-blue-400/40'} 
                ${Math.random() > 0.5 ? 'rounded-full' : 'rounded-lg'}
                backdrop-blur-sm`}
              style={{
                boxShadow: Math.random() > 0.5 ? '0 0 20px rgba(59, 130, 246, 0.5)' : 'none'
              }}
            />
          </motion.div>
        ))}

        {/* Blue shine waves */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`wave-${i}`}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.1, 0] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: i * 2.5,
              ease: "easeInOut"
            }}
          >
            <div 
              className="w-full h-full"
              style={{
                background: `radial-gradient(circle at ${50 + i * 20}% ${30 + i * 25}%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)`
              }}
            />
          </motion.div>
        ))}
        
        {/* Animated grid pattern with blue tint */}
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="h-full w-full" style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }} />
        </motion.div>

        {/* Blue glow orbs */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute w-32 h-32 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
              filter: 'blur(20px)'
            }}
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
            }}
            animate={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
            }}
            transition={{ 
              duration: 20 + Math.random() * 10, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          />
        ))}
      </div>
    );
  }
  
  return null;
};

export default AnimatedBackground;