const Donation = require('../models/Donation');

const getDashboard = async (req, res) => {
  const filter = req.user.role === 'donor' ? { donorId: req.user._id } : { matchedNgoId: req.user._id };
  try {
    const claimed = await Donation.find({ ...filter, status: 'claimed' });
    const metrics = {
      totalSaved: claimed.reduce((sum, d) => sum + d.quantity, 0),
      co2Reduced: claimed.length * 1.2, // Mock calc: kg CO2 per donation
      badges: req.user.badges,
    };
    res.json(metrics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboard };