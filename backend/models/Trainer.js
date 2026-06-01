const mongoose = require('mongoose');

const TrainerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialization: [String],
  experience: { type: Number },
  bio: { type: String },
  certifications: [String],
  assignedMembers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Member' }],
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  schedule: [
    {
      day: String,
      startTime: String,
      endTime: String,
    },
  ],
  isAvailable: { type: Boolean, default: true },
  salary: { type: Number },
  joinDate: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Trainer', TrainerSchema);
