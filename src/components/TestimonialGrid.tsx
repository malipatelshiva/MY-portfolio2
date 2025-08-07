import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

interface Testimonial {
  name: string;
  company: string;
  text: string;
  rating: number;
}

interface TestimonialGridProps {
  testimonials: Testimonial[];
  logos: string[];
}

const TestimonialGrid: React.FC<TestimonialGridProps> = ({ testimonials, logos }) => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl p-12 shadow-2xl border border-blue-200/20"
        >
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Testimonials & Audience
          </h2>
          
          {/* Testimonial Slider */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="relative h-64 flex items-center justify-center">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="absolute inset-0 flex items-center justify-center text-center"
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ 
                    opacity: index === currentTestimonial ? 1 : 0,
                    x: index === currentTestimonial ? 0 : (index < currentTestimonial ? -100 : 100)
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="max-w-2xl">
                    <Quote className="mx-auto mb-6 text-blue-600" size={48} />
                    <p className="text-xl text-gray-700 mb-6 leading-relaxed italic">
                      "{testimonial.text}"
                    </p>
                    
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={20} />
                      ))}
                    </div>
                    
                    <div>
                      <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
                      <p className="text-gray-600">{testimonial.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Testimonial dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* Company Logos */}
          <div className="border-t pt-12">
            <p className="text-center text-gray-600 mb-8 text-lg">Trusted by professionals at</p>
            <div className="flex justify-center items-center gap-12 flex-wrap">
              {logos.map((logo, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="text-2xl font-bold text-gray-400 hover:text-black transition-colors cursor-pointer filter grayscale hover:grayscale-0"
                >
                  {logo}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialGrid;