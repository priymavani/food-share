import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Phone, Heart } from 'lucide-react';

const DashboardMap = ({ restaurants, userType = 'ngo' }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Map Header */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          Interactive Map
        </h2>
        <p className="text-gray-600">
          {userType === 'ngo' 
            ? 'Find nearby restaurants and hotels with available food donations'
            : 'Locate NGOs in your area that could benefit from your food donations'
          }
        </p>
      </div>

      {/* Map Placeholder */}
      <div className="relative h-96 bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Grid overlay for map feel */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" 
               style={{
                 backgroundImage: `
                   linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                   linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                 `,
                 backgroundSize: '20px 20px'
               }}>
          </div>
        </div>

        {/* Location Markers */}
        {restaurants?.map((location, index) => (
          <motion.div
            key={location.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className="absolute"
            style={{
              left: `${20 + (index % 3) * 25}%`,
              top: `${30 + Math.floor(index / 3) * 20}%`,
            }}
          >
            {/* Marker */}
            <motion.div
              whileHover={{ scale: 1.2 }}
              className={`w-8 h-8 rounded-full border-4 border-white shadow-lg cursor-pointer ${
                userType === 'ngo' 
                  ? 'bg-orange-500' 
                  : 'bg-primary-500'
              }`}
            >
              <MapPin className="w-4 h-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </motion.div>

            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 z-10"
            >
              <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-3 min-w-48">
                <h3 className="font-semibold text-gray-800 text-sm mb-1">
                  {location.name}
                </h3>
                <div className="space-y-1 text-xs text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Navigation className="w-3 h-3" />
                    <span>{location.distance}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Phone className="w-3 h-3" />
                    <span>{location.phone}</span>
                  </div>
                  {userType === 'ngo' && location.availableFood && (
                    <div className="flex items-center space-x-1">
                      <Heart className="w-3 h-3" />
                      <span>{location.availableFood}</span>
                    </div>
                  )}
                  {userType === 'donor' && location.focus && (
                    <div className="flex items-center space-x-1">
                      <Heart className="w-3 h-3" />
                      <span>Focus: {location.focus}</span>
                    </div>
                  )}
                </div>
              </div>
              {/* Arrow */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white"></div>
            </motion.div>

            {/* Pulse animation */}
            <motion.div
              animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`absolute inset-0 rounded-full ${
                userType === 'ngo' 
                  ? 'bg-orange-400' 
                  : 'bg-primary-400'
              }`}
            />
          </motion.div>
        ))}

        {/* User Location */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
        >
          <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg relative">
            <motion.div
              animate={{ scale: [1, 2.5, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-blue-400 rounded-full"
            />
          </div>
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1">
            <div className="bg-blue-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              You are here
            </div>
          </div>
        </motion.div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
          <h4 className="text-sm font-semibold text-gray-800 mb-2">Legend</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="text-xs text-gray-600">Your Location</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                userType === 'ngo' ? 'bg-orange-500' : 'bg-primary-500'
              }`}></div>
              <span className="text-xs text-gray-600">
                {userType === 'ngo' ? 'Restaurants' : 'NGOs'}
              </span>
            </div>
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute top-4 right-4 space-y-2">
          <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
            <span className="text-lg font-bold text-gray-600">+</span>
          </button>
          <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
            <span className="text-lg font-bold text-gray-600">−</span>
          </button>
        </div>
      </div>

      {/* Map Footer */}
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing {restaurants?.length || 0} {userType === 'ngo' ? 'restaurants' : 'NGOs'} nearby
          </span>
          <button className="text-primary-600 hover:text-primary-700 font-medium">
            View Full Map
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardMap;