const mongoose = require('mongoose');

const MembershipPlanSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['basic', 'standard', 'premium'], required: true },
  price: { type: Number, required: true },
  duration: { type: Number, required: true }, // in months
  features: [String],
  isActive: { type: Boolean, default: true },
  color: { type: String, default: '#6366f1' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('MembershipPlan', MembershipPlanSchema);
