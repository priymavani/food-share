const Donation = require('../models/Donation');
const Match = require('../models/Match');
const Chat = require('../models/Chat');

const acceptMatch = async (req, res) => {
  const { donationId } = req.body;
  try {
    const donation = await Donation.findById(donationId);
    if (donation.matchedNgoId.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });

    donation.status = 'claimed';
    await donation.save();

    await Match.create({ donationId, ngoId: req.user._id, status: 'accepted' });

    // Start chat
    const chat = await Chat.create({ participants: [donation.donorId, req.user._id] });
    res.json({ message: 'Accepted', chatId: chat._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { acceptMatch };