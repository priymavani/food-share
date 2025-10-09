import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Menu, X, Users, Building } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Register', path: '/register' },
    { name: 'Login', path: '/login' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAFAFA]/90 backdrop-blur-lg shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-10 h-10 bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] rounded-full flex items-center justify-center"
            >
              <Heart className="w-6 h-6 text-[#FAFAFA]" />
            </motion.div>
            <span className="text-xl font-bold text-[#2F2F2F] group-hover:text-[#20B2AA] transition-colors">
              FoodBridge
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative font-medium text-[#2F2F2F] transition-colors duration-300 ${
                  location.pathname === item.path
                    ? 'text-[#20B2AA]'
                    : 'hover:text-[#20B2AA]'
                }`}
              >
                {item.name}
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 top-full h-0.5 w-full bg-[#20B2AA]"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Donate Food Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block bg-[#20B2AA] text-[#FAFAFA] px-6 py-2 rounded-full hover:bg-[#20B2AA]/90 transition-colors"
          >
            <Heart className="w-4 h-4 mr-2 inline" />
            Donate Food
          </motion.button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-[#2F2F2F] hover:bg-[#20B2AA]/10 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block py-2 font-medium text-[#2F2F2F] transition-colors ${
                  location.pathname === item.path
                    ? 'text-[#20B2AA]'
                    : 'hover:text-[#20B2AA]'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <button className="w-full bg-[#20B2AA] text-[#FAFAFA] px-6 py-2 rounded-full hover:bg-[#20B2AA]/90 transition-colors">
              <Heart className="w-4 h-4 mr-2 inline" />
              Donate Food
            </button>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;