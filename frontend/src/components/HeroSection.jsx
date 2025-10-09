import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, Users, Building, ArrowRight, Sparkles } from 'lucide-react';

const HeroSection = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        duration: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-[#20B2AA]/10 via-[#FAFAFA] to-[#5DADE2]/10"
        style={{
          backgroundImage: `url('https://via.placeholder.com/1920x1080?text=Map+Background')`, // Replace with actual map image URL
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15, // Lightly visible map
          zIndex: -1,
        }}
      />

      {/* Floating Icons */}
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="absolute top-1/4 left-1/4 text-[#20B2AA] opacity-20"
      >
        <Heart className="w-16 h-16" />
      </motion.div>

      <motion.div
        variants={floatingVariants}
        animate="animate"
        style={{ animationDelay: '1s' }}
        className="absolute top-1/3 right-1/4 text-[#F7DC6F] opacity-20"
      >
        <Users className="w-20 h-20" />
      </motion.div>

      <motion.div
        variants={floatingVariants}
        animate="animate"
        style={{ animationDelay: '2s' }}
        className="absolute bottom-1/4 left-1/3 text-[#5DADE2] opacity-20"
      >
        <Building className="w-12 h-12" />
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center px-4 py-2 bg-[#FAFAFA]/80 backdrop-blur-sm rounded-full border border-[#20B2AA]/20 mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#20B2AA] mr-2" />
            <span className="text-sm font-medium text-[#2F2F2F]">
              Reducing Food Waste • Feeding Hope
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-[#2F2F2F]"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
              Connecting Hearts
            </span>
            <br />
            Through Food
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[#2F2F2F]/80 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Bridge the gap between surplus food and those in need. Join our platform where restaurants, hotels, and NGOs unite to create a world without hunger or waste.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/register')}
              className="flex items-center group text-lg px-8 py-4 bg-[#20B2AA] text-[#FAFAFA] rounded-full hover:bg-[#20B2AA]/90 transition-colors"
            >
              <Users className="w-5 h-5 mr-2" />
              Register as NGO
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/register')}
              className="flex items-center group text-lg px-8 py-4 bg-[#5DADE2] text-[#FAFAFA] rounded-full hover:bg-[#5DADE2]/90 transition-colors"
            >
              <Building className="w-5 h-5 mr-2" />
              Register as Restaurant
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {[
              { number: '50K+', label: 'Meals Donated', color: 'text-[#20B2AA]' },
              { number: '500+', label: 'NGOs Connected', color: 'text-[#F7DC6F]' },
              { number: '200+', label: 'Restaurants', color: 'text-[#5DADE2]' },
              { number: '25+', label: 'Cities', color: 'text-[#F7DC6F]' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 rounded-2xl bg-[#FAFAFA]/80 backdrop-blur-sm border border-[#20B2AA]/10"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
                  className={`text-2xl md:text-3xl font-bold ${stat.color} mb-1`}
                >
                  {stat.number}
                </motion.div>
                <div className="text-sm text-[#2F2F2F]/80 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#20B2AA]/50 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-[#20B2AA] rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;