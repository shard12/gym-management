const mongoose = require('mongoose');

const MemberSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  membershipPlan: { type: mongoose.Schema.Types.ObjectId, ref: 'MembershipPlan' },
  trainer: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer' },
  membershipStatus: {
    type: String,
    enum: ['active', 'expired', 'pending', 'cancelled'],
    default: 'pending',
  },
  joinDate: { type: Date, default: Date.now },
  renewalDate: { type: Date },
  age: { type: Number },
  gender: { type: String, enum: ['male', 'female', 'other'] },
  address: { type: String },
  emergencyContact: { type: String },
  healthConditions: { type: String },
  goal: { type: String },
  weight: { type: Number },
  height: { type: Number },
  bmi: { type: Number },
  workoutSchedule: [
    {
      day: String,
      exercises: [String],
      time: String,
    },
  ],
  dietPlan: {
    breakfast: String,
    lunch: String,
    dinner: String,
    snacks: String,
    calories: Number,
    notes: String,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Member', MemberSchema);
