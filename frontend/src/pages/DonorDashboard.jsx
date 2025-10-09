import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  MapPin, 
  Bell, 
  User, 
  Plus, 
  Search,
  Phone,
  Navigation,
  Heart,
  Clock,
  CheckCircle,
  X,
  Building
} from 'lucide-react';

// Components
import Sidebar from '../components/dashboard/Sidebar';
import DashboardMap from '../components/dashboard/DashboardMap';
import RecommendationCarousel from '../components/dashboard/RecommendationCarousel';
import FoodUploadModal from '../components/dashboard/FoodUploadModal';
import HowItWorksCard from '../components/dashboard/HowItWorksCard';

const DonorDashboard = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isFoodModalOpen, setIsFoodModalOpen] = useState(false);
  const [requests, setRequests] = useState([
    {
      id: 1,
      ngo: 'Hope Food Bank',
      contact: 'Sarah Johnson',
      phone: '+1 (555) 123-4567',
      requestedMeals: '20 meals',
      time: '1 hour ago',
      status: 'pending',
      message: 'We urgently need meals for our evening distribution program.',
    },
    {
      id: 2,
      ngo: 'City Angels NGO',
      contact: 'Emily Rodriguez',
      phone: '+1 (555) 234-5678',
      requestedMeals: '15 meals',
      time: '3 hours ago',
      status: 'pending',
      message: 'Looking for meals for homeless shelter program tonight.',
    },
    {
      id: 3,
      ngo: 'Meals for All',
      contact: 'Lisa Thompson',
      phone: '+1 (555) 345-6789',
      requestedMeals: '30 meals',
      time: '1 day ago',
      status: 'accepted',
      message: 'Thank you for accepting! We will pick up at 6 PM.',
    },
  ]);

  const nearbyNGOs = [
    {
      id: 1,
      name: 'Hope Food Bank',
      contact: 'Sarah Johnson',
      phone: '+1 (555) 123-4567',
      distance: '0.8 km',
      focus: 'Family Support',
      lat: 40.7128,
      lng: -74.0060,
    },
    {
      id: 2,
      name: 'City Angels NGO',
      contact: 'Emily Rodriguez',
      phone: '+1 (555) 234-5678',
      distance: '1.5 km',
      focus: 'Homeless Support',
      lat: 40.7580,
      lng: -73.9855,
    },
    {
      id: 3,
      name: 'Meals for All',
      contact: 'Lisa Thompson',
      phone: '+1 (555) 345-6789',
      distance: '2.3 km',
      focus: 'Senior Citizens',
      lat: 40.7614,
      lng: -73.9776,
    },
  ];

  const handleRequestResponse = (requestId, response) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: response } : req
      )
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-8">
            {/* Welcome Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] rounded-2xl p-8 text-[#FAFAFA]"
            >
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                Welcome back, Grand Plaza Hotel! 🏨
              </h1>
              <p className="text-[#FAFAFA]/90 mb-4">
                You've donated 1,845 meals this month. Your generosity is making a real difference!
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {[
                  { label: 'Meals Donated', value: '1,845' },
                  { label: 'Active Requests', value: '8' },
                  { label: 'Partner NGOs', value: '23' },
                  { label: 'CO₂ Saved', value: '2.1T' },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-xl md:text-2xl font-bold text-[#F7DC6F]">
                      {stat.value}
                    </div>
                    <div className="text-sm text-[#FAFAFA]/90">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* How It Works Card */}
            <HowItWorksCard userType="donor" />

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsFoodModalOpen(true)}
                className="bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10 hover:shadow-md transition-all duration-300 text-left"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#20B2AA]/10 rounded-xl flex items-center justify-center">
                    <Plus className="w-6 h-6 text-[#20B2AA]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#2F2F2F]">
                      Upload Food
                    </h3>
                    <p className="text-[#2F2F2F]/80">
                      Share available meals with NGOs
                    </p>
                  </div>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('map')}
                className="bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10 hover:shadow-md transition-all duration-300 text-left"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#20B2AA]/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-[#20B2AA]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#2F2F2F]">
                      View NGOs
                    </h3>
                    <p className="text-[#2F2F2F]/80">
                      Find NGOs in your area
                    </p>
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Recent Requests */}
            <div className="bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10">
              <h2 className="text-xl font-bold text-[#2F2F2F] mb-4">Recent Requests</h2>
              <div className="space-y-4">
                {requests.slice(0, 3).map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-4 bg-[#20B2AA]/5 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-[#2F2F2F]">{request.ngo}</h3>
                      <p className="text-[#2F2F2F]/80 text-sm">{request.requestedMeals} • {request.time}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      request.status === 'pending' ? 'bg-[#F7DC6F]/20 text-[#F7DC6F]' :
                      request.status === 'accepted' ? 'bg-[#20B2AA]/20 text-[#20B2AA]' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <RecommendationCarousel restaurants={nearbyNGOs} userType="donor" />
          </div>
        );

      case 'map':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-[#2F2F2F]">
                Nearby NGOs
              </h1>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                <input
                  type="text"
                  placeholder="Search NGOs..."
                  className="pl-10 pr-4 py-2 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                />
              </div>
            </div>
            
            <DashboardMap restaurants={nearbyNGOs} userType="donor" />
            
            {/* NGO Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyNGOs.map((ngo) => (
                <motion.div
                  key={ngo.id}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[#2F2F2F] mb-1">
                        {ngo.name}
                      </h3>
                      <p className="text-[#2F2F2F]/80 text-sm flex items-center">
                        <Navigation className="w-4 h-4 mr-1" />
                        {ngo.distance}
                      </p>
                    </div>
                    <span className="bg-[#20B2AA]/10 text-[#20B2AA] px-2 py-1 rounded-lg text-xs font-medium">
                      {ngo.focus}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-[#2F2F2F]/60" />
                      <span className="text-[#2F2F2F]/80 text-sm">{ngo.contact}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-[#2F2F2F]/60" />
                      <span className="text-[#2F2F2F]/80 text-sm">{ngo.phone}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsFoodModalOpen(true)}
                    className="w-full bg-[#20B2AA] text-[#FAFAFA] px-4 py-2 rounded-lg font-semibold hover:bg-[#20B2AA]/90 transition-colors"
                  >
                    Send Food Offer
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'requests':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#2F2F2F]">Food Requests</h1>
            
            <div className="space-y-4">
              {requests.map((request) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-[#20B2AA]/10 rounded-xl flex items-center justify-center">
                        <Heart className="w-6 h-6 text-[#20B2AA]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#2F2F2F]">
                          {request.ngo}
                        </h3>
                        <p className="text-[#2F2F2F]/80">{request.contact} • {request.time}</p>
                        <p className="text-[#2F2F2F]/80 text-sm">{request.requestedMeals} requested</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      request.status === 'pending' ? 'bg-[#F7DC6F]/20 text-[#F7DC6F]' :
                      request.status === 'accepted' ? 'bg-[#20B2AA]/20 text-[#20B2AA]' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </div>

                  <div className="bg-[#20B2AA]/5 rounded-lg p-4 mb-4">
                    <p className="text-[#2F2F2F]/80 italic">"{request.message}"</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-[#2F2F2F]/60" />
                    <span className="text-[#2F2F2F]/80 text-sm">{request.phone}</span>
                  </div>

                  {request.status === 'pending' && (
                    <div className="flex space-x-3 mt-4">
                      <button
                        onClick={() => handleRequestResponse(request.id, 'accepted')}
                        className="flex-1 bg-[#20B2AA] text-[#FAFAFA] px-4 py-2 rounded-lg hover:bg-[#20B2AA]/90 transition-colors"
                      >
                        Accept Request
                      </button>
                      <button
                        onClick={() => handleRequestResponse(request.id, 'declined')}
                        className="flex-1 bg-[#2F2F2F]/10 text-[#2F2F2F] px-4 py-2 rounded-lg hover:bg-[#2F2F2F]/20 transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#2F2F2F]">Notifications</h1>
            
            <div className="space-y-4">
              {[
                {
                  id: 1,
                  title: 'New Food Request',
                  message: 'Hope Food Bank requested 20 meals for tonight',
                  time: '10 minutes ago',
                  type: 'info',
                  isRead: false,
                },
                {
                  id: 2,
                  title: 'Pickup Confirmed',
                  message: 'City Angels NGO confirmed pickup at 7 PM',
                  time: '2 hours ago',
                  type: 'success',
                  isRead: false,
                },
                {
                  id: 3,
                  title: 'Impact Report',
                  message: 'Your monthly impact report is ready',
                  time: '1 day ago',
                  type: 'info',
                  isRead: true,
                },
              ].map((notification) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10 ${
                    !notification.isRead ? 'border-l-4 border-l-[#F7DC6F]' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[#2F2F2F] mb-1">
                        {notification.title}
                      </h3>
                      <p className="text-[#2F2F2F]/80 mb-2">{notification.message}</p>
                      <p className="text-[#2F2F2F]/60 text-sm">{notification.time}</p>
                    </div>
                    {!notification.isRead && (
                      <div className="w-2 h-2 bg-[#F7DC6F] rounded-full" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#2F2F2F]">Profile Settings</h1>
            
            <div className="bg-[#FAFAFA] rounded-2xl p-8 shadow-sm border border-[#20B2AA]/10">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-20 h-20 bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] rounded-full flex items-center justify-center">
                  <Building className="w-10 h-10 text-[#FAFAFA]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[#2F2F2F]">Grand Plaza Hotel</h2>
                  <p className="text-[#2F2F2F]/80">Restaurant • Registered since 2023</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                    Restaurant Name
                  </label>
                  <input
                    type="text"
                    value="Grand Plaza Hotel"
                    className="w-full px-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                    Manager Name
                  </label>
                  <input
                    type="text"
                    value="Michael Chen"
                    className="w-full px-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value="manager@grandplaza.com"
                    className="w-full px-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value="+1 (555) 987-6543"
                    className="w-full px-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                  Address
                </label>
                <input
                  type="text"
                  value="456 Plaza Avenue, New York, NY 10001"
                  className="w-full px-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                />
              </div>

              <button className="mt-8 bg-[#20B2AA] text-[#FAFAFA] px-4 py-2 rounded-lg font-semibold hover:bg-[#20B2AA]/90 transition-colors">
                Update Profile
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-20">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} userType="donor" />

        {/* Main Content */}
        <div className="flex-1 p-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </div>
      </div>

      {/* Food Upload Modal */}
      <FoodUploadModal 
        isOpen={isFoodModalOpen} 
        onClose={() => setIsFoodModalOpen(false)} 
      />
    </div>
  );
};

export default DonorDashboard;