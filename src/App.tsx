import React from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import FeatureCards from './components/FeatureCards';
import ProjectGrid from './components/ProjectGrid';
import TestimonialGrid from './components/TestimonialGrid';
import ContactForm from './components/ContactForm';
import { Code, Server, Brain, Palette } from 'lucide-react';

function App() {
  const timelineItems = [
    {
      date: '2024 - Present',
      title: 'Full-Stack Developer',
      company: 'Gamyam Technologies',
      description: '8 months at Gamyam Technologies: Led RUHA Project (AI)',
      achievements: [
        'Built scalable web tools for students/aspirants',
        'Empowering future leaders with tech',
        'Led AI integration and machine learning implementations',
        'Developed responsive web applications with modern frameworks'
      ]
    }
  ];

  const features = [
    {
      title: 'Seamless Frontend',
      description: 'React + Next.js',
      icon: Code,
      tooltip: 'Modern React patterns with TypeScript and responsive design'
    },
    {
      title: 'Reliable Backends',
      description: 'Node.js',
      icon: Server,
      tooltip: 'Scalable server architectures with Express and MongoDB'
    },
    {
      title: 'AI Integrations',
      description: 'NLP, Vision, LLM',
      icon: Brain,
      tooltip: 'Machine learning models and natural language processing'
    },
    {
      title: 'Modern UI',
      description: 'Tailwind, Swiss Design',
      icon: Palette,
      tooltip: 'Clean, accessible interfaces with attention to detail'
    }
  ];

  const projects = [
    {
      title: 'RUHA',
      description: 'Effortless resume screening AI',
      longDescription: 'An intelligent resume screening system that uses advanced AI algorithms to match candidates with job requirements. Built with React, Node.js, and integrated machine learning models for natural language processing and document analysis.',
      tech: ['React', 'Node.js', 'AI/ML', 'NLP', 'MongoDB', 'Express'],
      liveUrl: 'https://ruha-demo.netlify.app',
      demoUrl: 'https://ruha-demo.netlify.app',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'CodeMentor',
      description: 'Personalized tutoring built with real-time LLM feedback',
      longDescription: 'A personalized coding tutorial platform that provides real-time feedback using large language models. Features interactive coding exercises, AI-powered code review, and adaptive learning paths tailored to individual student needs.',
      tech: ['Next.js', 'TypeScript', 'LLM API', 'Real-time Chat', 'PostgreSQL'],
      liveUrl: 'https://codementor-ai.netlify.app',
      demoUrl: 'https://codementor-ai.netlify.app',
      githubUrl: 'https://github.com/malipatel/codementor',
      image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'EduSync',
      description: 'Student management system with analytics',
      longDescription: 'A comprehensive student management system designed for educational institutions. Features include student enrollment, grade tracking, attendance management, and detailed analytics dashboards for administrators and teachers.',
      tech: ['React', 'Node.js', 'Charts.js', 'MySQL', 'Socket.io'],
      liveUrl: 'https://edusync-platform.netlify.app',
      image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'SmartChat AI',
      description: 'Intelligent chatbot with natural language processing',
      longDescription: 'An advanced AI chatbot system that understands context and provides intelligent responses. Built with modern NLP techniques, real-time messaging, and seamless integration capabilities for businesses.',
      tech: ['Python', 'FastAPI', 'OpenAI', 'WebSocket', 'Redis', 'Docker'],
      liveUrl: 'https://smartchat-ai.netlify.app',
      demoUrl: 'https://smartchat-ai.netlify.app',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'DataViz Pro',
      description: 'Interactive data visualization dashboard',
      longDescription: 'A powerful data visualization platform that transforms complex datasets into interactive, beautiful charts and dashboards. Features real-time data updates, custom chart types, and collaborative sharing.',
      tech: ['React', 'D3.js', 'Node.js', 'PostgreSQL', 'WebSocket', 'AWS'],
      liveUrl: 'https://dataviz-pro.netlify.app',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'TaskFlow',
      description: 'Project management with AI-powered insights',
      longDescription: 'A comprehensive project management tool enhanced with AI insights for better productivity. Features include task automation, team collaboration, progress tracking, and intelligent project recommendations.',
      tech: ['Vue.js', 'Node.js', 'MongoDB', 'Socket.io', 'AI/ML', 'Docker'],
      liveUrl: 'https://taskflow-ai.netlify.app',
      githubUrl: 'https://github.com/malipatel/taskflow',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'TechStart Inc.',
      text: 'Professional, reliable, and always innovating. Mali delivered our AI project ahead of schedule.',
      rating: 5
    },
    {
      name: 'Rajesh Kumar',
      company: 'Digital Solutions Ltd.',
      text: 'Brought AI projects to life with stunning efficiency. Exceptional technical skills and communication.',
      rating: 5
    },
    {
      name: 'Emily Chen',
      company: 'Innovation Labs',
      text: 'Outstanding full-stack development skills. The RUHA project exceeded all our expectations.',
      rating: 5
    }
  ];

  const logos = ['TechStart', 'DigitalSol', 'InnoLabs', 'Gamyam', 'NextGen'];

  return (
    <div className="min-h-screen font-['Inter',sans-serif] text-gray-900">
      <AnimatedBackground type="abstract-black" />
      
      <Hero 
        title="MALIPATEL SHIVAKUMAR"
        subtitle="Building seamless, intelligent web experiences."
        ctas={["Portfolio", "Email", "LinkedIn"]}
      />
      
      <Timeline items={timelineItems} />
      
      <FeatureCards features={features} />
      
      <ProjectGrid projects={projects} />
      
      <TestimonialGrid testimonials={testimonials} logos={logos} />
      
      <ContactForm />
      
      {/* Footer */}
      <footer className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl text-center">
            <p className="text-gray-600 mb-4">
              © 2025 MALIPATEL SHIVAKUMAR. Building the future, one line of code at a time.
            </p>
            <p className="text-sm text-gray-500">
              Made with React, TypeScript, and lots of ☕
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;