import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Heart, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: formData.email,
        password: formData.password,
      });
      const { token, user } = response.data;

      // Store token and user in localStorage
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      // Redirect based on role
      if (user.role === 'ngo') {
        navigate('/ngo-dashboard');
      } else {
        navigate('/donor-dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-[#FAFAFA] to-[#20B2AA]/10 pt-24 pb-12 flex items-center"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-md mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Heart className="w-8 h-8 text-[#FAFAFA]" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 text-[#2F2F2F]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
                Welcome Back
              </span>
            </h1>
            <p className="text-[#2F2F2F]/80">
              Sign in to continue making a difference
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="text-center text-red-500 mb-4">
              {error}
            </div>
          )}

          {/* Login Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#FAFAFA] rounded-2xl shadow-md border border-[#20B2AA]/10 overflow-hidden"
          >
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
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

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-[#2F2F2F] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-[#2F2F2F]/60" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-12 py-3 border border-[#20B2AA]/20 rounded-lg focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent transition-all bg-[#FAFAFA] text-[#2F2F2F]"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-[#2F2F2F]/60 hover:text-[#2F2F2F] transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-[#20B2AA] bg-[#FAFAFA] border-[#20B2AA]/20 rounded focus:ring-[#20B2AA] focus:ring-2"
                    />
                    <span className="ml-2 text-sm text-[#2F2F2F]/80">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-[#20B2AA] hover:text-[#20B2AA]/80">
                    Forgot password?
                  </a>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className={`w-full bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] text-[#FAFAFA] py-4 rounded-lg font-semibold hover:from-[#20B2AA]/90 hover:to-[#5DADE2]/90 transition-all duration-300 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                </motion.button>

                {/* Demo Accounts */}
                <div className="space-y-3">
                  <p className="text-center text-sm text-[#2F2F2F]/60">
                    Demo Accounts (for testing):
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ 
                        email: 'ngo@demo.com', 
                        password: 'demo123', 
                        rememberMe: false 
                      })}
                      className="text-xs bg-[#20B2AA]/10 text-[#20B2AA] px-3 py-2 rounded-lg hover:bg-[#20B2AA]/20 transition-colors"
                    >
                      NGO Demo Account
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ 
                        email: 'restaurant@demo.com', 
                        password: 'demo123', 
                        rememberMe: false 
                      })}
                      className="text-xs bg-[#5DADE2]/10 text-[#5DADE2] px-3 py-2 rounded-lg hover:bg-[#5DADE2]/20 transition-colors"
                    >
                      Restaurant Demo Account
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Footer */}
            <div className="bg-[#FAFAFA]/90 px-8 py-6 border-t border-[#20B2AA]/10">
              <p className="text-center text-[#2F2F2F]/80">
                Don't have an account?{' '}
                <button
                  onClick={() => navigate('/register')}
                  className="text-[#20B2AA] hover:text-[#20B2AA]/80 font-medium"
                >
                  Sign up
                </button>
              </p>
            </div>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mt-8"
          >
            <p className="text-sm text-[#2F2F2F]/60 mb-4">
              Trusted by thousands of organizations worldwide
            </p>
            <div className="flex justify-center space-x-8 opacity-60">
              {['500+ NGOs', '200+ Restaurants', '25+ Cities'].map((stat, index) => (
                <div key={index} className="text-xs text-[#2F2F2F]/80 font-medium">
                  {stat}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Login;