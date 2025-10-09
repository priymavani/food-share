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
  X
} from 'lucide-react';

// Components
import Sidebar from '../components/dashboard/Sidebar';
import DashboardMap from '../components/dashboard/DashboardMap';
import RecommendationCarousel from '../components/dashboard/RecommendationCarousel';
import RequestModal from '../components/dashboard/RequestModal';
import HowItWorksCard from '../components/dashboard/HowItWorksCard';

const NGODashboard = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Food Available',
      message: 'Grand Plaza Hotel has 20 meals available',
      time: '5 minutes ago',
      type: 'success',
      isRead: false,
    },
    {
      id: 2,
      title: 'Request Accepted',
      message: 'Green Leaf Bistro accepted your food request',
      time: '1 hour ago',
      type: 'info',
      isRead: false,
    },
    {
      id: 3,
      title: 'Pickup Reminder',
      message: "Don't forget to pickup food from Sunny Restaurant",
      time: '2 hours ago',
      type: 'warning',
      isRead: true,
    },
  ]);

  const nearbyRestaurants = [
    {
      id: 1,
      name: 'Grand Plaza Hotel',
      phone: '+1 (555) 123-4567',
      distance: '0.5 km',
      availableFood: '20 meals',
      type: 'Continental',
      lat: 40.7128,
      lng: -74.0060,
    },
    {
      id: 2,
      name: 'Green Leaf Bistro',
      phone: '+1 (555) 234-5678',
      distance: '1.2 km',
      availableFood: '15 meals',
      type: 'Vegan',
      lat: 40.7580,
      lng: -73.9855,
    },
    {
      id: 3,
      name: 'Sunny Restaurant',
      phone: '+1 (555) 345-6789',
      distance: '2.1 km',
      availableFood: '30 meals',
      type: 'Asian',
      lat: 40.7614,
      lng: -73.9776,
    },
  ];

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
                Welcome back, Hope Food Bank! 👋
              </h1>
              <p className="text-[#FAFAFA]/90 mb-4">
                You've helped distribute 2,485 meals this month. Amazing work!
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {[
                  { label: 'Meals This Week', value: '234' },
                  { label: 'Active Requests', value: '12' },
                  { label: 'Partner Restaurants', value: '45' },
                  { label: 'Families Helped', value: '156' },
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
            <HowItWorksCard userType="ngo" />

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsRequestModalOpen(true)}
                className="bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10 hover:shadow-md transition-all duration-300 text-left"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#20B2AA]/10 rounded-xl flex items-center justify-center">
                    <Plus className="w-6 h-6 text-[#20B2AA]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#2F2F2F]">
                      Request Food
                    </h3>
                    <p className="text-[#2F2F2F]/80">
                      Send a request to nearby restaurants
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
                      View Map
                    </h3>
                    <p className="text-[#2F2F2F]/80">
                      Find restaurants near you
                    </p>
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Recommendations */}
            <RecommendationCarousel restaurants={nearbyRestaurants} userType="ngo" />
          </div>
        );

      case 'map':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-[#2F2F2F]">
                Nearby Restaurants
              </h1>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                <input
                  type="text"
                  placeholder="Search restaurants..."
                  className="pl-10 pr-4 py-2 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                />
              </div>
            </div>
            
            <DashboardMap restaurants={nearbyRestaurants} userType="ngo" />
            
            {/* Restaurant Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nearbyRestaurants.map((restaurant) => (
                <motion.div
                  key={restaurant.id}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[#2F2F2F] mb-1">
                        {restaurant.name}
                      </h3>
                      <p className="text-[#2F2F2F]/80 text-sm flex items-center">
                        <Navigation className="w-4 h-4 mr-1" />
                        {restaurant.distance}
                      </p>
                    </div>
                    <span className="bg-[#20B2AA]/10 text-[#20B2AA] px-2 py-1 rounded-lg text-xs font-medium">
                      {restaurant.type}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-[#2F2F2F]/60" />
                      <span className="text-[#2F2F2F]/80 text-sm">{restaurant.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Heart className="w-4 h-4 text-[#2F2F2F]/60" />
                      <span className="text-[#2F2F2F]/80 text-sm">{restaurant.availableFood} available</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsRequestModalOpen(true)}
                    className="w-full bg-[#20B2AA] text-[#FAFAFA] px-4 py-2 rounded-lg font-semibold hover:bg-[#20B2AA]/90 transition-colors"
                  >
                    Send Request
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'requests':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#2F2F2F]">My Requests</h1>
            
            <div className="space-y-4">
              {[
                {
                  id: 1,
                  restaurant: 'Grand Plaza Hotel',
                  status: 'accepted',
                  time: '2 hours ago',
                  meals: '20 meals',
                  pickup: 'Today, 6:00 PM',
                },
                {
                  id: 2,
                  restaurant: 'Green Leaf Bistro',
                  status: 'pending',
                  time: '4 hours ago',
                  meals: '15 meals',
                  pickup: 'Pending',
                },
                {
                  id: 3,
                  restaurant: 'Sunny Restaurant',
                  status: 'completed',
                  time: '1 day ago',
                  meals: '30 meals',
                  pickup: 'Completed',
                },
              ].map((request) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        request.status === 'accepted' ? 'bg-[#20B2AA]/10' :
                        request.status === 'pending' ? 'bg-[#F7DC6F]/10' :
                        'bg-[#2F2F2F]/10'
                      }`}>
                        {request.status === 'accepted' ? (
                          <CheckCircle className="w-6 h-6 text-[#20B2AA]" />
                        ) : request.status === 'pending' ? (
                          <Clock className="w-6 h-6 text-[#F7DC6F]" />
                        ) : (
                          <CheckCircle className="w-6 h-6 text-[#2F2F2F]/60" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#2F2F2F]">
                          {request.restaurant}
                        </h3>
                        <p className="text-[#2F2F2F]/80">{request.meals} • {request.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        request.status === 'accepted' ? 'bg-[#20B2AA]/20 text-[#20B2AA]' :
                        request.status === 'pending' ? 'bg-[#F7DC6F]/20 text-[#F7DC6F]' :
                        'bg-[#2F2F2F]/20 text-[#2F2F2F]'
                      }`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                      <p className="text-[#2F2F2F]/80 text-sm mt-1">
                        Pickup: {request.pickup}
                      </p>
                    </div>
                  </div>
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
              {notifications.map((notification) => (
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
                  <User className="w-10 h-10 text-[#FAFAFA]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[#2F2F2F]">Hope Food Bank</h2>
                  <p className="text-[#2F2F2F]/80">NGO • Registered since 2023</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    value="Hope Food Bank"
                    className="w-full px-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                    Contact Person
                  </label>
                  <input
                    type="text"
                    value="Sarah Johnson"
                    className="w-full px-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value="contact@hopefoodbank.org"
                    className="w-full px-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value="+1 (555) 123-4567"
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
                  value="123 Community Street, New York, NY 10001"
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
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} userType="ngo" />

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

      {/* Request Modal */}
      <RequestModal 
        isOpen={isRequestModalOpen} 
        onClose={() => setIsRequestModalOpen(false)} 
      />
    </div>
  );
};

export default NGODashboard;