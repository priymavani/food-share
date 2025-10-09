import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, Users, Building, ArrowRight, Sparkles, Globe } from 'lucide-react';

const JoinMovement = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gradient-to-br from-[#20B2AA] to-[#5DADE2] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#20B2AA]/90 to-[#5DADE2]/90" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-40 -left-40 w-80 h-80 bg-[#F7DC6F]/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#F7DC6F]/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-[#FAFAFA]"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 bg-[#FAFAFA]/20 backdrop-blur-sm rounded-full border border-[#FAFAFA]/30 mb-8"
          >
            <Sparkles className="w-4 h-4 mr-2 text-[#F7DC6F]" />
            <span className="text-sm font-medium text-[#FAFAFA]">Join the Movement</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            Together, We Can
            <br />
            <span className="text-[#F7DC6F]">End Food Waste</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-[#FAFAFA]/90 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Every meal saved is a life touched. Join our global community of changemakers and be part of the solution to hunger and food waste.
          </motion.p>

          {/* Action Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12"
          >
            {/* NGO Card */}
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-[#FAFAFA]/10 backdrop-blur-lg rounded-2xl p-8 border border-[#FAFAFA]/20 hover:bg-[#FAFAFA]/20 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#FAFAFA]/20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Users className="w-8 h-8 text-[#F7DC6F]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#FAFAFA]">For NGOs</h3>
              <p className="text-[#FAFAFA]/90 mb-6 leading-relaxed">
                Connect with restaurants and hotels in your area. Get real-time notifications for food donations and help feed your community.
              </p>
              <button
                onClick={() => navigate('/register')}
                className="w-full bg-[#F7DC6F] text-[#2F2F2F] px-6 py-3 rounded-lg font-semibold hover:bg-[#F7DC6F]/90 transition-colors flex items-center justify-center group"
              >
                Register as NGO
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Restaurant Card */}
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-[#FAFAFA]/10 backdrop-blur-lg rounded-2xl p-8 border border-[#FAFAFA]/20 hover:bg-[#FAFAFA]/20 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#FAFAFA]/20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Building className="w-8 h-8 text-[#F7DC6F]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#FAFAFA]">For Restaurants</h3>
              <p className="text-[#FAFAFA]/90 mb-6 leading-relaxed">
                Turn your surplus food into hope. Easily donate excess meals to verified NGOs and track your positive environmental impact.
              </p>
              <button
                onClick={() => navigate('/register')}
                className="w-full bg-[#5DADE2] text-[#FAFAFA] px-6 py-3 rounded-lg font-semibold hover:bg-[#5DADE2]/90 transition-colors flex items-center justify-center group"
              >
                Register as Restaurant
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
          >
            {[
              { number: '50K+', label: 'Meals Donated' },
              { number: '500+', label: 'NGOs Active' },
              { number: '200+', label: 'Restaurants' },
              { number: '25+', label: 'Cities' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-2xl md:text-3xl font-bold text-[#F7DC6F] mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-[#FAFAFA]/90">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-xl md:text-2xl font-semibold mb-4 text-[#FAFAFA]">
              "We're not just sharing food — we're sharing hope."
            </h3>
            <p className="text-[#FAFAFA]/90 mb-8 max-w-2xl mx-auto">
              Every action counts. Every meal matters. Every person deserves food security.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#F7DC6F] text-[#2F2F2F] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#F7DC6F]/90 transition-colors flex items-center mx-auto group"
            >
              <Heart className="w-5 h-5 mr-2" />
              Start Making a Difference
              <Globe className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default JoinMovement;