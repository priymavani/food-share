import React from 'react';
import { motion } from 'framer-motion';
import { Home, MapPin, Bell, User, Heart, Building, Users } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, userType }) => {
  const menuItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'map', icon: MapPin, label: userType === 'ngo' ? 'Map' : 'NGOs' },
    { id: 'requests', icon: Heart, label: userType === 'ngo' ? 'My Requests' : 'Requests' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200 min-h-screen">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            userType === 'ngo' 
              ? 'bg-gradient-to-r from-primary-500 to-primary-600' 
              : 'bg-gradient-to-r from-orange-500 to-orange-600'
          }`}>
            {userType === 'ngo' ? (
              <Users className="w-6 h-6 text-white" />
            ) : (
              <Building className="w-6 h-6 text-white" />
            )}
          </div>
          <div>
            <h2 className="font-semibold text-gray-800">
              {userType === 'ngo' ? 'NGO Dashboard' : 'Donor Dashboard'}
            </h2>
            <p className="text-xs text-gray-500">
              {userType === 'ngo' ? 'Hope Food Bank' : 'Grand Plaza Hotel'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
              activeTab === item.id
                ? userType === 'ngo'
                  ? 'bg-primary-50 text-primary-700 border border-primary-200'
                  : 'bg-orange-50 text-orange-700 border border-orange-200'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
            
            {/* Active indicator */}
            {activeTab === item.id && (
              <motion.div
                layoutId="activeIndicator"
                className={`ml-auto w-2 h-2 rounded-full ${
                  userType === 'ngo' ? 'bg-primary-500' : 'bg-orange-500'
                }`}
              />
            )}
          </motion.button>
        ))}
      </nav>

      {/* Bottom Action */}
      <div className="absolute bottom-6 left-4 right-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-3 rounded-xl font-medium text-white transition-all duration-200 ${
            userType === 'ngo'
              ? 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700'
              : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
          }`}
        >
          {userType === 'ngo' ? 'Request Food' : 'Upload Food'}
        </motion.button>
      </div>
    </div>
  );
};

export default Sidebar;