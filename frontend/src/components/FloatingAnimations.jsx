import React from 'react';
import { motion } from 'framer-motion';
import { Apple, Carrot, Utensils, Leaf, Wheat } from 'lucide-react';

const FloatingAnimations = () => {
  const floatingItems = [
    { Icon: Apple, delay: 0, duration: 8, x: '10%', y: '20%' },
    { Icon: Carrot, delay: 1, duration: 10, x: '80%', y: '30%' },
    { Icon: Utensils, delay: 2, duration: 12, x: '15%', y: '70%' },
    { Icon: Leaf, delay: 3, duration: 9, x: '85%', y: '80%' },
    { Icon: Wheat, delay: 4, duration: 11, x: '50%', y: '10%' },
    { Icon: Apple, delay: 5, duration: 7, x: '70%', y: '60%' },
    { Icon: Carrot, delay: 6, duration: 13, x: '30%', y: '50%' },
    { Icon: Leaf, delay: 7, duration: 8, x: '90%', y: '15%' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {floatingItems.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-[#20B2AA]/20" // Teal Green with opacity
          style={{
            left: item.x,
            top: item.y,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0.3, 0.6, 0],
            scale: [0.5, 1.2, 0.8, 1.1, 0.6],
            y: [0, -30, 10, -20, 0],
            x: [0, 15, -10, 20, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <item.Icon className="w-8 h-8 md:w-12 md:h-12" />
        </motion.div>
      ))}

      {/* Gradient Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-[#20B2AA]/20 to-[#5DADE2]/20 rounded-full blur-3xl" // Teal Green to Sky Blue
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-[#5DADE2]/20 to-[#F7DC6F]/20 rounded-full blur-3xl" // Sky Blue to Lemon Yellow
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.2, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};

export default FloatingAnimations;