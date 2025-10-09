import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, Phone, Heart, Star, Navigation } from 'lucide-react';

const RecommendationCarousel = ({ restaurants, userType = 'ngo' }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const getRecommendationData = () => {
    if (userType === 'ngo') {
      return {
        title: 'Recommended Restaurants',
        subtitle: 'Restaurants near you with available food donations',
        buttonText: 'Send Request',
        emptyMessage: 'No restaurants available right now'
      };
    } else {
      return {
        title: 'Recommended NGOs',
        subtitle: 'NGOs in your area that could benefit from your donations',
        buttonText: 'Send Offer',
        emptyMessage: 'No NGOs found in your area'
      };
    }
  };

  const { title, subtitle, buttonText, emptyMessage } = getRecommendationData();

  if (!restaurants || restaurants.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
        <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-600 mb-2">{title}</h3>
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">{title}</h2>
            <p className="text-gray-600">{subtitle}</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div className="p-6">
        <div
          ref={scrollRef}
          className="flex overflow-x-auto scrollbar-hide gap-6 pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {restaurants.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="flex-shrink-0 w-80 bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">
                    {item.name}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Navigation className="w-4 h-4" />
                      <span>{item.distance}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span>4.{Math.floor(Math.random() * 9) + 1}</span>
                    </div>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-lg text-xs font-medium ${
                  userType === 'ngo' 
                    ? item.type 
                      ? 'bg-orange-100 text-orange-700'
                      : 'bg-blue-100 text-blue-700'
                    : 'bg-primary-100 text-primary-700'
                }`}>
                  {userType === 'ngo' ? item.type || 'Restaurant' : item.focus || 'NGO'}
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 text-sm">{item.phone}</span>
                </div>
                
                {userType === 'ngo' && item.availableFood && (
                  <div className="flex items-center space-x-3">
                    <Heart className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 text-sm">{item.availableFood} available</span>
                  </div>
                )}
                
                {userType === 'donor' && (
                  <div className="flex items-center space-x-3">
                    <Heart className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600 text-sm">
                      Contact: {item.contact || 'Available'}
                    </span>
                  </div>
                )}

                {/* Quick Info */}
                <div className="bg-gray-100 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-1">Quick Info</div>
                  <div className="text-sm text-gray-700">
                    {userType === 'ngo' 
                      ? `Usually donates ${Math.floor(Math.random() * 30) + 10} meals per week`
                      : `Serves ${Math.floor(Math.random() * 200) + 50} families monthly`
                    }
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-lg font-medium text-white transition-all duration-200 ${
                  userType === 'ngo'
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700'
                    : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
                }`}
              >
                {buttonText}
              </motion.button>
            </motion.div>
          ))}

          {/* Add more card for infinite feel */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex-shrink-0 w-80 bg-gradient-to-br from-primary-50 to-orange-50 rounded-xl p-6 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary-400 transition-all duration-300"
          >
            <Heart className="w-12 h-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">
              {userType === 'ngo' ? 'Explore More Restaurants' : 'Find More NGOs'}
            </h3>
            <p className="text-gray-500 text-sm">
              {userType === 'ngo' 
                ? 'Discover more food sources in your area'
                : 'Connect with more organizations that need help'
              }
            </p>
          </motion.div>
        </div>
      </div>

      {/* Indicators */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-center space-x-2">
          {Array.from({ length: Math.min(restaurants.length, 5) }).map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === 0 
                  ? userType === 'ngo' ? 'bg-primary-500' : 'bg-orange-500'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendationCarousel;