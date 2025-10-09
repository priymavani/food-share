const Chat = require('../models/Chat');

const sendMessage = async (req, res) => {
  const { chatId, text } = req.body;
  try {
    const chat = await Chat.findById(chatId);
    if (!chat.participants.includes(req.user._id)) return res.status(403).json({ message: 'Unauthorized' });

    chat.messages.push({ senderId: req.user._id, text });
    await chat.save();

    // Real-time emit
    chat.participants.forEach(async participant => {
      const user = await User.findById(participant);
      if (user.socketId && user._id.toString() !== req.user._id.toString()) {
        req.io.to(user.socketId).emit('newMessage', { chatId, text, senderId: req.user._id });
      }
    });

    res.json({ message: 'Sent' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getChat = async (req, res) => {
  const { chatId } = req.params;
  try {
    const chat = await Chat.findById(chatId);
    if (!chat.participants.includes(req.user._id)) return res.status(403).json({ message: 'Unauthorized' });
    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendMessage, getChat };