const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  date: { type: Date, default: Date.now },
  checkIn: { type: String },
  checkOut: { type: String },
  status: { type: String, enum: ['present', 'absent', 'late'], default: 'present' },
  notes: { type: String },
  markedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
});

module.exports = mongoose.model('Attendance', AttendanceSchema);
