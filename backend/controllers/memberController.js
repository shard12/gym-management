const User = require('../models/User');
const Member = require('../models/Member');
const Attendance = require('../models/Attendance');

// @desc    Get all members
// @route   GET /api/members
// @access  Admin
exports.getAllMembers = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const query = {};

    let memberQuery = Member.find(query)
      .populate('user', 'name email phone avatar isActive createdAt')
      .populate('membershipPlan', 'name type price duration')
      .populate({ path: 'trainer', populate: { path: 'user', select: 'name email' } })
      .sort({ createdAt: -1 });

    const members = await memberQuery;

    // Filter by search
    let filtered = members;
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.user?.name?.toLowerCase().includes(s) ||
          m.user?.email?.toLowerCase().includes(s) ||
          m.user?.phone?.includes(s)
      );
    }

    if (status) {
      filtered = filtered.filter((m) => m.membershipStatus === status);
    }

    const total = filtered.length;
    const paginated = filtered.slice((page - 1) * limit, page * limit);

    res.json({ success: true, count: total, members: paginated, page: Number(page), totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get single member
// @route   GET /api/members/:id
// @access  Admin/Trainer/Member(own)
exports.getMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id)
      .populate('user', '-password')
      .populate('membershipPlan')
      .populate({ path: 'trainer', populate: { path: 'user', select: 'name email phone avatar' } });

    if (!member) return res.status(404).json({ success: false, message: 'Member not found' });

    res.json({ success: true, member });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get member by user ID
// @route   GET /api/members/user/:userId
// @access  Private
exports.getMemberByUserId = async (req, res) => {
  try {
    const member = await Member.findOne({ user: req.params.userId })
      .populate('user', '-password')
      .populate('membershipPlan')
      .populate({ path: 'trainer', populate: { path: 'user', select: 'name email phone avatar' } });

    if (!member) return res.status(404).json({ success: false, message: 'Member not found' });

    res.json({ success: true, member });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Update member
// @route   PUT /api/members/:id
// @access  Admin
exports.updateMember = async (req, res) => {
  try {
    const { name, email, phone, age, gender, address, goal, weight, height,
      membershipStatus, membershipPlan, trainer, workoutSchedule, dietPlan, renewalDate } = req.body;

    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ success: false, message: 'Member not found' });

    // Update user fields
    if (name || email || phone) {
      await User.findByIdAndUpdate(member.user, { name, email, phone });
    }

    // Update BMI if weight/height provided
    let bmi = member.bmi;
    if (weight && height) {
      const h = height / 100;
      bmi = (weight / (h * h)).toFixed(1);
    }

    const updated = await Member.findByIdAndUpdate(
      req.params.id,
      { age, gender, address, goal, weight, height, bmi, membershipStatus, membershipPlan, trainer, workoutSchedule, dietPlan, renewalDate },
      { new: true, runValidators: true }
    ).populate('user', '-password').populate('membershipPlan').populate({ path: 'trainer', populate: { path: 'user', select: 'name' } });

    res.json({ success: true, member: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Delete member
// @route   DELETE /api/members/:id
// @access  Admin
exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ success: false, message: 'Member not found' });

    await User.findByIdAndDelete(member.user);
    await Member.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Member deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get member attendance
// @route   GET /api/members/:id/attendance
// @access  Private
exports.getMemberAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ member: req.params.id }).sort({ date: -1 }).limit(30);
    const total = attendance.length;
    const present = attendance.filter((a) => a.status === 'present').length;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    res.json({ success: true, attendance, stats: { total, present, percentage } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
