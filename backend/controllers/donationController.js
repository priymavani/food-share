const Donation = require('../models/Donation');
const User = require('../models/User');
const geolib = require('geolib');
const { OpenAI } = require('openai'); // Correct import

// Initialize OpenAI only if API key exists
const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

const postDonation = async (req, res) => {
  if (req.user.role !== 'donor') return res.status(403).json({ message: 'Unauthorized' });
  const { title, description, quantity, expiry, location } = req.body;
  const photos = req.files ? req.files.map(file => file.path) : [];

  try {
    const donation = await Donation.create({
      donorId: req.user._id,
      title,
      description,
      quantity,
      expiry,
      location,
      photos,
    });

    // Trigger matching
    await matchDonation(donation, req.io); // Already async

    // Gamification: Check badges
    const donor = await User.findById(req.user._id);
    const donationCount = await Donation.countDocuments({ donorId: req.user._id });
    if (donationCount === 5) donor.badges.push('Bronze Donor');
    else if (donationCount === 20) donor.badges.push('Silver Donor');
    await donor.save();

    res.status(201).json(donation);
  } catch (error) {
    console.error('Post donation error:', error);
    res.status(500).json({ message: error.message });
  }
};

const getDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ status: 'available' }).populate('donorId', 'name location');
    res.json(donations);
  } catch (error) {
    console.error('Get donations error:', error);
    res.status(500).json({ message: error.message });
  }
};

// Matching Logic
const matchDonation = async (donation, io) => {
  try {
    const ngos = await User.find({ role: 'ngo' });
    let bestNgo = null;
    let maxScore = 0;

    for (const ngo of ngos) {
      const distance = geolib.getDistance(donation.location, ngo.location) / 1000; // km
      let score = (distance < 10 ? 50 : 0) + (ngo.needs.some(need => donation.description.includes(need)) ? 30 : 0);

      // Optional AI boost
      if (openai) {
        try {
          const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'user',
                content: `Score match (0-100) for donation: ${donation.description} to NGO needs: ${ngo.needs.join(', ')}`,
              },
            ],
          });
          score += parseInt(response.choices[0].message.content) || 0;
        } catch (aiError) {
          console.error('OpenAI error:', aiError.message);
          // Continue without AI score
        }
      }

      if (score > maxScore) {
        bestNgo = ngo;
        maxScore = score;
      }
    }

    if (bestNgo && maxScore > 50) {
      // Update donation
      donation.matchedNgoId = bestNgo._id;
      donation.status = 'matched';
      await donation.save();

      // Notification via Socket.io
      if (bestNgo.socketId) {
        io.to(bestNgo.socketId).emit('newMatch', {
          donationId: donation._id,
          message: 'New match found!',
        });
      }
    }
  } catch (error) {
    console.error('Match donation error:', error);
  }
};

module.exports = { postDonation, getDonations };