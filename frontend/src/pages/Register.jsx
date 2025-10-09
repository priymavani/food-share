import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Building, Mail, Lock, User, Phone, MapPin, Globe } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('ngo'); // 'ngo' or 'donor'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    organizationName: '',
    phone: '',
    address: '', // String address
    website: '',
    description: '', // Comma-separated needs
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const payload = {
        email: formData.email,
        password: formData.password,
        role: userType, // 'ngo' or 'donor'
        name: formData.name,
        location: formData.address, // Send as string
        phone: formData.phone,
        needs: formData.description.split(',').map(item => item.trim()).filter(item => item), // Convert to array
        organizationName: formData.organizationName,
        website: formData.website,
      };

      const response = await axios.post('http://localhost:5000/api/auth/register', payload);
      const { token, user } = response.data;

      // Store token in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      // Redirect based on role
      if (user.role === 'ngo') {
        navigate('/ngo-dashboard');
      } else {
        navigate('/donor-dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      setLoading(false);
    }
  };

  const toggleUserType = (type) => {
    setUserType(type);
  };

  const formVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5 }
    },
    exit: { 
      opacity: 0, 
      x: -30,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-[#FAFAFA] to-[#20B2AA]/10 pt-24 pb-12"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 text-[#2F2F2F]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
                Join Our Community
              </span>
            </h1>
            <p className="text-lg text-[#2F2F2F]/80 max-w-2xl mx-auto">
              Register to start making a difference. Choose your role and help us 
              build a world without food waste.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="text-center text-red-500 mb-4">
              {error}
            </div>
          )}

          {/* User Type Toggle */}
          <div className="flex justify-center mb-8">
            <div className="bg-[#FAFAFA] p-2 rounded-2xl shadow-sm border border-[#20B2AA]/10">
              <div className="flex space-x-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleUserType('ngo')}
                  className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    userType === 'ngo'
                      ? 'bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] text-[#FAFAFA] shadow-md'
                      : 'text-[#2F2F2F]/80 hover:text-[#20B2AA]'
                  }`}
                >
                  <Users className="w-5 h-5 mr-2" />
                  NGO
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleUserType('donor')}
                  className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    userType === 'donor'
                      ? 'bg-gradient-to-r from-[#5DADE2] to-[#20B2AA] text-[#FAFAFA] shadow-md'
                      : 'text-[#2F2F2F]/80 hover:text-[#5DADE2]'
                  }`}
                >
                  <Building className="w-5 h-5 mr-2" />
                  Donor
                </motion.button>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="bg-[#FAFAFA] rounded-3xl shadow-md border border-[#20B2AA]/10 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left Side - Info */}
              <div className={`p-8 lg:p-12 ${
                userType === 'ngo' 
                  ? 'bg-gradient-to-br from-[#20B2AA] to-[#5DADE2]' 
                  : 'bg-gradient-to-br from-[#5DADE2] to-[#20B2AA]'
              } text-[#FAFAFA]`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={userType}
                    variants={formVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    {userType === 'ngo' ? (
                      <>
                        <Users className="w-16 h-16 mb-6" />
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">
                          Register as NGO
                        </h2>
                        <p className="text-[#FAFAFA]/90 mb-6 leading-relaxed">
                          Connect with donors in your area to receive surplus food 
                          donations. Help feed your community and reduce food waste.
                        </p>
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-[#F7DC6F] rounded-full" />
                            <span className="text-[#FAFAFA]/90">Real-time donation notifications</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-[#F7DC6F] rounded-full" />
                            <span className="text-[#FAFAFA]/90">Interactive map of nearby donors</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-[#F7DC6F] rounded-full" />
                            <span className="text-[#FAFAFA]/90">Impact tracking and analytics</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <Building className="w-16 h-16 mb-6" />
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">
                          Register as Donor
                        </h2>
                        <p className="text-[#FAFAFA]/90 mb-6 leading-relaxed">
                          Turn your surplus food into hope. Easily connect with 
                          verified NGOs and track your positive impact on the 
                          community and environment.
                        </p>
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-[#F7DC6F] rounded-full" />
                            <span className="text-[#FAFAFA]/90">Simple food posting system</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-[#F7DC6F] rounded-full" />
                            <span className="text-[#FAFAFA]/90">Connect with local NGOs</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-[#F7DC6F] rounded-full" />
                            <span className="text-[#FAFAFA]/90">Environmental impact reports</span>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Side - Form */}
              <div className="p-8 lg:p-12">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F]"
                          placeholder="Your full name"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F]"
                          placeholder="your@email.com"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Password */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                        <input
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F]"
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                        <input
                          type="password"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F]"
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Organization Info */}
                  <div>
                    <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                      {userType === 'ngo' ? 'NGO Name' : 'Donor Organization Name'}
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                      <input
                        type="text"
                        name="organizationName"
                        value={formData.organizationName}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F]"
                        placeholder={userType === 'ngo' ? 'NGO name' : 'Donor organization name'}
                        required
                      />
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F]"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                        Website (Optional)
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                        <input
                          type="url"
                          name="website"
                          value={formData.website}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F]"
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                      Address
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F]"
                        placeholder="e.g., C-2 801, Prayosha Bliss near Sumukh Circle"
                        required
                      />
                    </div>
                  </div>

                  {/* Needs */}
                  <div>
                    <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                      Needs (comma-separated, optional)
                    </label>
                    <div className="relative">
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F] resize-none"
                        placeholder="e.g., rice, vegetables, canned goods"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className={`w-full py-4 rounded-lg font-semibold text-[#FAFAFA] transition-all duration-300 ${
                      userType === 'ngo'
                        ? 'bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] hover:from-[#20B2AA]/90 hover:to-[#5DADE2]/90'
                        : 'bg-gradient-to-r from-[#5DADE2] to-[#20B2AA] hover:from-[#5DADE2]/90 hover:to-[#20B2AA]/90'
                    } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </motion.button>

                  {/* Login Link */}
                  <p className="text-center text-[#2F2F2F]/80">
                    Already have an account?{' '}
                    <button
                      onClick={() => navigate('/login')}
                      className="text-[#20B2AA] hover:text-[#20B2AA]/80 font-medium"
                    >
                      Sign in
                    </button>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Register;