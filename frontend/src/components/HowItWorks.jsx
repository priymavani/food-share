import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, MapPin, Heart, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      title: 'Register',
      description: 'Sign up as an NGO or Restaurant/Hotel on our platform',
      color: 'from-[#20B2AA] to-[#5DADE2]', // Teal Green to Sky Blue
    },
    {
      icon: MapPin,
      title: 'Connect',
      description: 'Find nearby partners using our intelligent location mapping',
      color: 'from-[#5DADE2] to-[#20B2AA]', // Sky Blue to Teal Green
    },
    {
      icon: Heart,
      title: 'Share',
      description: 'Post available food or send requests with real-time notifications',
      color: 'from-[#20B2AA] to-[#F7DC6F]', // Teal Green to Lemon Yellow
    },
    {
      icon: CheckCircle,
      title: 'Impact',
      description: 'Track your positive impact and help reduce food waste',
      color: 'from-[#5DADE2] to-[#F7DC6F]', // Sky Blue to Lemon Yellow
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#FAFAFA] to-[#FAFAFA]/90 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#2F2F2F]">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
              How Our App Works
            </span>
          </h2>
          <p className="text-lg text-[#2F2F2F]/80 max-w-3xl mx-auto">
            Simple steps to make a meaningful impact. Join thousands of organizations already making a difference.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#20B2AA]/50 to-transparent z-10" />
              )}

              <div className="bg-[#FAFAFA] rounded-2xl p-8 shadow-sm border border-[#20B2AA]/10 hover:shadow-md transition-all duration-300 h-full">
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] text-[#FAFAFA] rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center mb-6 mx-auto`}
                >
                  <step.icon className="w-8 h-8 text-[#FAFAFA]" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-[#2F2F2F] mb-4 text-center">
                  {step.title}
                </h3>
                <p className="text-[#2F2F2F]/80 text-center leading-relaxed">
                  {step.description}
                </p>

                {/* Hover Effect */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color} origin-left`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] rounded-3xl p-8 md:p-12 text-[#FAFAFA]">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Make a Difference?
            </h3>
            <p className="text-[#FAFAFA]/90 mb-6 max-w-2xl mx-auto">
              Join our community of changemakers and start your journey towards reducing food waste and feeding those in need.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#F7DC6F] text-[#2F2F2F] px-8 py-3 rounded-lg font-semibold hover:bg-[#F7DC6F]/90 transition-colors"
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;