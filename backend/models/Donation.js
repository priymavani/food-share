const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  quantity: { type: Number, required: true },
  expiry: { type: Date, required: true },
  location: { type: { lat: Number, lng: Number }, required: true },
  photos: { type: [String], default: [] }, // Cloudinary URLs
  status: { type: String, enum: ['available', 'matched', 'claimed'], default: 'available' },
  matchedNgoId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);