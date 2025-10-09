import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Globe, Users, Utensils } from 'lucide-react';

const WhyItMatters = () => {
  const [counters, setCounters] = useState({
    foodWaste: 0,
    hungryPeople: 0,
    co2Emissions: 0,
    economicLoss: 0,
  });

  const finalValues = {
    foodWaste: 1300,
    hungryPeople: 828,
    co2Emissions: 3300,
    economicLoss: 940,
  };

  const stats = [
    {
      icon: Utensils,
      value: counters.foodWaste,
      suffix: 'M tonnes',
      label: 'Food Wasted Annually',
      description: 'Of food produced globally goes to waste',
      color: 'from-[#20B2AA] to-[#5DADE2]', // Teal Green to Sky Blue
    },
    {
      icon: Users,
      value: counters.hungryPeople,
      suffix: 'M people',
      label: 'Go Hungry Daily',
      description: 'While enough food exists to feed everyone',
      color: 'from-[#5DADE2] to-[#20B2AA]', // Sky Blue to Teal Green
    },
    {
      icon: Globe,
      value: counters.co2Emissions,
      suffix: 'M tonnes',
      label: 'CO₂ from Food Waste',
      description: 'Contributing to climate change',
      color: 'from-[#20B2AA] to-[#F7DC6F]', // Teal Green to Lemon Yellow
    },
    {
      icon: TrendingUp,
      value: counters.economicLoss,
      suffix: 'B USD',
      label: 'Economic Loss',
      description: 'Value of food wasted annually',
      color: 'from-[#5DADE2] to-[#F7DC6F]', // Sky Blue to Lemon Yellow
    },
  ];

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    const intervals = Object.keys(finalValues).map((key) => {
      const finalValue = finalValues[key];
      const increment = finalValue / steps;
      let currentValue = 0;

      return setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
          currentValue = finalValue;
          clearInterval(intervals[Object.keys(finalValues).indexOf(key)]);
        }
        setCounters((prev) => ({
          ...prev,
          [key]: Math.floor(currentValue),
        }));
      }, stepDuration);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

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
              Why It Matters
            </span>
          </h2>
          <p className="text-lg text-[#2F2F2F]/80 max-w-3xl mx-auto">
            The global food crisis demands immediate action. Every meal saved is a step towards a more sustainable and equitable world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-[#FAFAFA] rounded-2xl p-8 shadow-sm border border-[#20B2AA]/10 hover:shadow-md transition-all duration-300"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mb-6 mx-auto`}
              >
                <stat.icon className="w-8 h-8 text-[#FAFAFA]" />
              </motion.div>

              {/* Counter */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value.toLocaleString()}{stat.suffix}
                </div>
                <h3 className="text-lg font-semibold text-[#2F2F2F] mb-2">
                  {stat.label}
                </h3>
                <p className="text-[#2F2F2F]/80 text-sm leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Impact Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-[#20B2AA]/10 to-[#5DADE2]/10 rounded-3xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-[#2F2F2F] mb-6">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
              Together, We Can Change These Numbers
            </span>
          </h3>
          <p className="text-lg text-[#2F2F2F]/80 max-w-4xl mx-auto leading-relaxed mb-8">
            By connecting surplus food with those who need it most, we're not just feeding people – we're building a sustainable future. Every donation creates a ripple effect of positive change in our communities.
          </p>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              {
                title: '🌱 Environmental Impact',
                description: 'Reduce greenhouse gas emissions and landfill waste',
              },
              {
                title: '❤️ Social Impact',
                description: 'Provide nutritious meals to vulnerable communities',
              },
              {
                title: '💰 Economic Impact',
                description: 'Save costs for businesses and create efficient systems',
              },
            ].map((impact, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-[#FAFAFA] rounded-xl p-6 shadow-sm border border-[#20B2AA]/10"
              >
                <h4 className="text-lg font-semibold text-[#2F2F2F] mb-3">{impact.title}</h4>
                <p className="text-[#2F2F2F]/80">{impact.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyItMatters;