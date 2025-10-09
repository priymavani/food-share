import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Heart } from 'lucide-react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm FoodBot 🤖 How can I help you today? I can assist with donations, finding NGOs, or answering questions about our platform!",
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const quickReplies = [
    'How to donate food?',
    'Find NGOs near me',
    'Register as restaurant',
    'Contact support',
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('donate') || lowerMessage.includes('food')) {
      return 'Great! To donate food, register as a restaurant/hotel, then use our dashboard to post available food. NGOs in your area will be notified! 🍽️';
    } else if (lowerMessage.includes('ngo') || lowerMessage.includes('find')) {
      return 'You can find NGOs on our interactive map! Just register and access the dashboard to see all verified NGOs near you. 📍';
    } else if (lowerMessage.includes('register')) {
      return "Registration is simple! Choose whether you're an NGO or Restaurant/Hotel, fill out the form, and start making a difference today! ✨";
    } else {
      return 'Thanks for your message! Our team will help you reduce food waste and feed those in need. Feel free to explore our platform! 💚';
    }
  };

  const handleQuickReply = (reply) => {
    setInputValue(reply);
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] text-[#FAFAFA] rounded-full shadow-xl flex items-center justify-center transition-all duration-300 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageCircle className="w-6 h-6" />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] rounded-full opacity-30"
        />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 w-80 h-96 bg-[#FAFAFA] rounded-2xl shadow-2xl border border-[#20B2AA]/10 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#20B2AA] to-[#5DADE2] p-4 text-[#FAFAFA]">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Heart className="w-5 h-5 text-[#F7DC6F]" />
                  <span className="font-semibold">FoodBot Assistant</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-[#FAFAFA]/20 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto h-64 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      message.sender === 'user'
                        ? 'bg-[#20B2AA] text-[#FAFAFA]'
                        : 'bg-[#20B2AA]/10 text-[#2F2F2F]'
                    }`}
                  >
                    <p>{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === 'user' ? 'text-[#FAFAFA]/80' : 'text-[#2F2F2F]/60'
                      }`}
                    >
                      {message.timestamp}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Replies */}
            <div className="px-4 py-2 border-t border-[#20B2AA]/10">
              <div className="flex flex-wrap gap-2 mb-2">
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickReply(reply)}
                    className="px-2 py-1 text-xs bg-[#20B2AA]/10 text-[#2F2F2F] rounded-full hover:bg-[#20B2AA]/20 hover:text-[#20B2AA] transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-[#20B2AA]/10">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 border border-[#20B2AA]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#20B2AA] focus:border-transparent bg-[#FAFAFA] text-[#2F2F2F]"
                />
                <button
                  onClick={handleSendMessage}
                  className="p-2 bg-[#20B2AA] text-[#FAFAFA] rounded-lg hover:bg-[#20B2AA]/90 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;