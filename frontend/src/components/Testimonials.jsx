import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const scrollRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'NGO Director',
      organization: 'Hope Food Bank',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      content: 'FoodBridge has revolutionized how we connect with local restaurants. We\'ve been able to provide 40% more meals to families in need.',
      rating: 5,
      impact: '2,000+ meals served',
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Restaurant Manager',
      organization: 'Green Leaf Bistro',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      content: 'Instead of throwing away perfectly good food, we now know it goes to people who truly need it. The platform makes donation so simple.',
      rating: 5,
      impact: '500+ kg food donated',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Community Volunteer',
      organization: 'City Angels NGO',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      content: 'The real-time notifications help us respond quickly to food donations. We\'ve created a network of hope in our community.',
      rating: 5,
      impact: '150+ families helped',
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Hotel Operations',
      organization: 'Grand Plaza Hotel',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      content: 'FoodBridge aligns perfectly with our sustainability goals. We\'ve reduced waste by 60% while supporting local communities.',
      rating: 5,
      impact: '1,200+ kg food saved',
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      role: 'Charity Coordinator',
      organization: 'Meals for All',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      content: 'The map feature helps us find the nearest food sources quickly. It\'s like having a guardian angel for food security.',
      rating: 5,
      impact: '800+ people fed',
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'Chef & Owner',
      organization: 'Farm to Table',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      content: 'As a chef, I believe food should nourish people, not landfills. This platform gives our surplus food a meaningful purpose.',
      rating: 5,
      impact: '300+ meals shared',
    },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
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
              Stories of Impact
            </span>
          </h2>
          <p className="text-lg text-[#2F2F2F]/80 max-w-3xl mx-auto">
            Real stories from real people making a difference in their communities through our platform.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#FAFAFA] shadow-sm rounded-full flex items-center justify-center hover:bg-[#20B2AA]/10 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-[#2F2F2F]" />
          </button>

          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-[#FAFAFA] shadow-sm rounded-full flex items-center justify-center hover:bg-[#20B2AA]/10 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-[#2F2F2F]" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            className="flex overflow-x-auto scrollbar-hide gap-6 px-12 pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="flex-shrink-0 w-80 bg-[#FAFAFA] rounded-2xl p-8 shadow-sm border border-[#20B2AA]/10 hover:shadow-md transition-all duration-300"
              >
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-6">
                  <Quote className="w-8 h-8 text-[#20B2AA] opacity-50" />
                  {/* Rating */}
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#F7DC6F] fill-current" />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <p className="text-[#2F2F2F]/80 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Impact Badge */}
                <div className="bg-[#20B2AA]/10 rounded-lg p-3 mb-6">
                  <p className="text-[#20B2AA] font-semibold text-sm text-center">
                    🎯 {testimonial.impact}
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-[#2F2F2F]">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-[#2F2F2F]/80">{testimonial.role}</p>
                    <p className="text-sm text-[#20B2AA] font-medium">
                      {testimonial.organization}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-[#2F2F2F] mb-4">
            Ready to Share Your Impact Story?
          </h3>
          <p className="text-[#2F2F2F]/80 mb-6 max-w-2xl mx-auto">
            Join thousands of organizations already making a difference. Your story could inspire others to take action.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#20B2AA] text-[#FAFAFA] px-8 py-3 rounded-lg font-semibold hover:bg-[#20B2AA]/90 transition-colors"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;