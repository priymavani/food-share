import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, MapPin, Heart, CheckCircle, Upload, Bell } from 'lucide-react';

const HowItWorksCard = ({ userType = 'ngo' }) => {
  const ngoSteps = [
    {
      icon: UserPlus,
      title: 'Register',
      description: 'Sign up as an NGO and complete your profile',
      color: 'from-blue-500 to-purple-500',
    },
    {
      icon: MapPin,
      title: 'Explore',
      description: 'Find nearby restaurants and hotels on the map',
      color: 'from-primary-500 to-emerald-500',
    },
    {
      icon: Heart,
      title: 'Request',
      description: 'Send food requests or respond to available donations',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: CheckCircle,
      title: 'Collect',
      description: 'Coordinate pickup and distribute to those in need',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const donorSteps = [
    {
      icon: Upload,
      title: 'Upload',
      description: 'Post available surplus food with details',
      color: 'from-blue-500 to-purple-500',
    },
    {
      icon: Bell,
      title: 'Notify',
      description: 'NGOs in your area get instant notifications',
      color: 'from-primary-500 to-emerald-500',
    },
    {
      icon: Heart,
      title: 'Connect',
      description: 'Accept requests and coordinate with NGOs',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: CheckCircle,
      title: 'Impact',
      description: 'Track your contribution to reducing food waste',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const steps = userType === 'ngo' ? ngoSteps : donorSteps;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          How Our Platform Works
        </h2>
        <p className="text-gray-600">
          {userType === 'ngo' 
            ? 'Simple steps to receive food donations and help your community'
            : 'Easy way to donate surplus food and make a positive impact'
          }
        </p>
      </div>

      {/* Steps */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="relative text-center group"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-3 w-6 h-0.5 bg-gradient-to-r from-gray-300 to-transparent z-0" />
              )}

              {/* Step Number */}
              <div className="absolute -top-2 -left-2 w-6 h-6 bg-gradient-to-r from-primary-500 to-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold z-10">
                {index + 1}
              </div>

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:shadow-lg transition-shadow duration-300`}
              >
                <step.icon className="w-8 h-8 text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>

              {/* Hover Effect */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color} origin-center rounded-full`}
              />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <div className={`bg-gradient-to-r ${
            userType === 'ngo' 
              ? 'from-primary-50 to-emerald-50' 
              : 'from-orange-50 to-red-50'
          } rounded-xl p-6`}>
            <h4 className="text-lg font-semibold text-gray-800 mb-2">
              {userType === 'ngo' 
                ? 'Ready to help your community?' 
                : 'Ready to reduce food waste?'
              }
            </h4>
            <p className="text-gray-600 mb-4">
              {userType === 'ngo'
                ? 'Start by exploring nearby restaurants or sending your first food request.'
                : 'Begin by uploading your available food or exploring local NGOs.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`px-6 py-2 rounded-lg font-medium text-white transition-all duration-200 ${
                  userType === 'ngo'
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700'
                    : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
                }`}
              >
                {userType === 'ngo' ? 'Send Food Request' : 'Upload Food'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
              >
                View Map
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HowItWorksCard;