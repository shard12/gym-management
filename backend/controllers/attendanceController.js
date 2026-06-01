const Attendance = require('../models/Attendance');
const Member = require('../models/Member');

// @desc    Mark attendance
// @route   POST /api/attendance
// @access  Admin/Trainer
exports.markAttendance = async (req, res) => {
  try {
    const { memberId, status, checkIn, checkOut, notes, date } = req.body;

    const attendance = await Attendance.create({
      member: memberId,
      status: status || 'present',
      checkIn: checkIn || new Date().toTimeString().slice(0, 5),
      checkOut,
      notes,
      date: date || new Date(),
      markedBy: req.user._id,
    });

    const populated = await Attendance.findById(attendance._id)
      .populate({ path: 'member', populate: { path: 'user', select: 'name email avatar' } });

    res.status(201).json({ success: true, attendance: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all attendance (today)
// @route   GET /api/attendance
// @access  Admin
exports.getAttendance = async (req, res) => {
  try {
    const { date, memberId, month } = req.query;

    let query = {};

    if (memberId) query.member = memberId;

    if (date) {
      const d = new Date(date);
      const start = new Date(d.setHours(0, 0, 0, 0));
      const end = new Date(d.setHours(23, 59, 59, 999));
      query.date = { $gte: start, $lte: end };
    } else if (month) {
      const [year, m] = month.split('-');
      const start = new Date(year, m - 1, 1);
      const end = new Date(year, m, 0, 23, 59, 59);
      query.date = { $gte: start, $lte: end };
    } else {
      // Default: today
      const today = new Date();
      const start = new Date(today.setHours(0, 0, 0, 0));
      const end = new Date(today.setHours(23, 59, 59, 999));
      query.date = { $gte: start, $lte: end };
    }

    const attendance = await Attendance.find(query)
      .populate({ path: 'member', populate: { path: 'user', select: 'name email avatar' } })
      .sort({ date: -1 });

    res.json({ success: true, count: attendance.length, attendance });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get monthly report
// @route   GET /api/attendance/report/:memberId
// @access  Private
exports.getMemberReport = async (req, res) => {
  try {
    const { memberId } = req.params;
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const attendance = await Attendance.find({
      member: memberId,
      date: { $gte: start, $lte: end },
    }).sort({ date: 1 });

    const total = attendance.length;
    const present = attendance.filter((a) => a.status === 'present').length;
    const absent = attendance.filter((a) => a.status === 'absent').length;
    const late = attendance.filter((a) => a.status === 'late').length;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    res.json({ success: true, attendance, stats: { total, present, absent, late, percentage } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
