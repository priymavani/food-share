import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, 
  Users, 
  Building, 
  MapPin, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  Star,
  Globe,
  Zap
} from 'lucide-react';

// Components
import HeroSection from '../components/HeroSection';
import HowItWorks from '../components/HowItWorks';
import WhyItMatters from '../components/WhyItMatters';
import Testimonials from '../components/Testimonials';
import JoinMovement from '../components/JoinMovement';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <div className="py-16">
          <HowItWorks />
        </div>
        <div className="py-16 bg-white rounded-2xl shadow-sm">
          <WhyItMatters />
        </div>
        <div className="py-16">
          <Testimonials />
        </div>
        <div className="py-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl">
          <JoinMovement />
        </div>
      </div>
    </motion.div>
  );
};

export default Home;