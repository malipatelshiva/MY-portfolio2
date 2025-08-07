import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Brain, Palette, DivideIcon as LucideIcon } from 'lucide-react';

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  tooltip: string;
}

interface FeatureCardsProps {
  features: Feature[];
}

const FeatureCards: React.FC<FeatureCardsProps> = ({ features }) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl p-12 shadow-2xl border border-blue-200/20"
        >
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">What I Bring</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.08, y: -8 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                className="relative bg-gradient-to-br from-blue-50/30 to-white rounded-xl p-6 text-center cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 group border border-blue-100/20"
              >
                <div className="mb-4 flex justify-center">
                  <feature.icon size={48} className="text-blue-600 group-hover:scale-110 group-hover:text-blue-700 transition-all duration-300" />
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                
                {/* Tooltip */}
                {hoveredCard === index && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 rounded-lg text-xs whitespace-nowrap z-10 shadow-lg"
                  >
                    {feature.tooltip}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-blue-600"></div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureCards;