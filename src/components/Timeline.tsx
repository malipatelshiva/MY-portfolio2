import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Award, Users } from 'lucide-react';

interface TimelineItem {
  date: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <section id="journey" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl p-12 shadow-2xl border border-blue-200/20"
        >
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">My Journey</h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600"></div>
            
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                className="relative flex items-start mb-12 last:mb-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full border-4 border-white shadow-lg shadow-blue-500/50"></div>
                
                {/* Content */}
                <div className="ml-20 bg-gradient-to-br from-blue-50/50 to-white rounded-xl p-6 w-full border border-blue-100/30 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
                  <div className="flex items-center gap-3 mb-3">
                    <Briefcase className="text-blue-600" size={20} />
                    <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      {item.date}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-lg text-gray-700 mb-4">{item.company}</p>
                  <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                  
                  <div className="space-y-2">
                    {item.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Award className="text-blue-500 mt-1 flex-shrink-0" size={16} />
                        <span className="text-gray-700 text-sm">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;