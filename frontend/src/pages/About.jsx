import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Globe, Award, Target, Eye } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      bio: 'Former NGO director with 10+ years in food security initiatives.',
    },
    {
      name: 'Michael Rodriguez',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      bio: 'Tech innovator passionate about using technology for social good.',
    },
    {
      name: 'Emily Park',
      role: 'Head of Partnerships',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      bio: 'Expert in building relationships between NGOs and businesses.',
    },
    {
      name: 'David Kim',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      bio: 'Operations specialist ensuring smooth food distribution networks.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'Every action we take is driven by empathy and care for those in need.',
      color: 'from-[#20B2AA] to-[#5DADE2]', // Teal Green to Sky Blue
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in the power of bringing people together for a common cause.',
      color: 'from-[#5DADE2] to-[#20B2AA]', // Sky Blue to Teal Green
    },
    {
      icon: Globe,
      title: 'Sustainability',
      description: 'Creating a positive impact on both society and the environment.',
      color: 'from-[#20B2AA] to-[#F7DC6F]', // Teal Green to Lemon Yellow
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to providing the best platform for food donation and distribution.',
      color: 'from-[#5DADE2] to-[#F7DC6F]', // Sky Blue to Lemon Yellow
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-20 bg-[#FAFAFA]" // Light Gray background
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#20B2AA]/10 to-[#5DADE2]/10 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-[#2F2F2F]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
                Our Story
              </span>
            </h1>
            <p className="text-xl text-[#2F2F2F]/80 leading-relaxed">
              Born from a simple belief: that no one should go hungry while perfectly good food goes to waste. We're building bridges between abundance and need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-[#2F2F2F] mb-6">
                How One Meal Can Change a Life
              </h2>
              <div className="space-y-6 text-[#2F2F2F]/80 leading-relaxed">
                <p>
                  It started with Maria, a single mother of three, who walked into our local food bank one cold winter evening. She hadn't eaten in two days, saving every bit of food for her children.
                </p>
                <p>
                  That same night, just three blocks away, the Grand Hotel was disposing of dozens of perfectly prepared meals from a cancelled event. The irony was heartbreaking – and it sparked an idea.
                </p>
                <p>
                  What if we could create a bridge? A simple, efficient way to connect surplus food with those who need it most? What if technology could turn waste into hope?
                </p>
                <p className="text-[#20B2AA] font-semibold">
                  Today, Maria volunteers with us, helping other families find the support they need. She often says, "One meal didn't just feed my body – it fed my hope."
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&h=400&fit=crop"
                  alt="Community sharing food"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2F2F2F]/50 to-transparent" />
                <div className="absolute bottom-6 left-6 text-[#FAFAFA]">
                  <p className="text-lg font-semibold">
                    "We're not just sharing food — we're sharing hope."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#FAFAFA]/90">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-[#2F2F2F] mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
                Mission & Vision
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-[#FAFAFA] rounded-2xl p-8 shadow-sm border border-[#20B2AA]/10"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-[#FAFAFA]" />
              </div>
              <h3 className="text-2xl font-bold text-[#2F2F2F] mb-4">Our Mission</h3>
              <p className="text-[#2F2F2F]/80 leading-relaxed">
                To eliminate food waste and hunger by creating seamless connections between food surplus and food need. We empower restaurants, hotels, and NGOs with technology that transforms waste into nourishment and hope into action.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-[#FAFAFA] rounded-2xl p-8 shadow-sm border border-[#20B2AA]/10"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-[#5DADE2] to-[#F7DC6F] rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-[#FAFAFA]" />
              </div>
              <h3 className="text-2xl font-bold text-[#2F2F2F] mb-4">Our Vision</h3>
              <p className="text-[#2F2F2F]/80 leading-relaxed">
                A world where every community has access to nutritious food, where surplus becomes sustenance, and where technology serves humanity's most basic needs. We envision a future where food waste is a thing of the past.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-[#2F2F2F] mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
                Our Values
              </span>
            </h2>
            <p className="text-lg text-[#2F2F2F]/80 max-w-3xl mx-auto">
              These core principles guide everything we do and shape the way we build our platform and serve our community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center group"
              >
                <div className={`w-20 h-20 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="w-10 h-10 text-[#FAFAFA]" />
                </div>
                <h3 className="text-xl font-bold text-[#2F2F2F] mb-4">
                  {value.title}
                </h3>
                <p className="text-[#2F2F2F]/80 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-[#FAFAFA]/90">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-[#2F2F2F] mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
                Meet Our Team
              </span>
            </h2>
            <p className="text-lg text-[#2F2F2F]/80 max-w-3xl mx-auto">
              Passionate individuals united by a common goal: creating a world without hunger or food waste.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-[#FAFAFA] rounded-2xl p-6 shadow-sm border border-[#20B2AA]/10 text-center group"
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#20B2AA]/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-bold text-[#2F2F2F] mb-2">
                  {member.name}
                </h3>
                <p className="text-[#20B2AA] font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-[#2F2F2F]/80 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#20B2AA] to-[#5DADE2]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center text-[#FAFAFA]"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join Us in Making a Difference
            </h2>
            <p className="text-xl text-[#FAFAFA]/90 mb-8 max-w-3xl mx-auto">
              Whether you're an NGO, restaurant, or individual who cares about food security, there's a place for you in our community.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#F7DC6F] text-[#2F2F2F] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#F7DC6F]/90 transition-colors"
            >
              Get Started Today
            </motion.button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;