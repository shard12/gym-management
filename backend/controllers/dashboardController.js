const User = require('../models/User');
const Member = require('../models/Member');
const Trainer = require('../models/Trainer');
const Payment = require('../models/Payment');
const Attendance = require('../models/Attendance');

// @desc    Get admin dashboard stats
// @route   GET /api/dashboard/admin
// @access  Admin
exports.getAdminStats = async (req, res) => {
  try {
    const totalMembers = await Member.countDocuments();
    const activeMembers = await Member.countDocuments({ membershipStatus: 'active' });
    const totalTrainers = await Trainer.countDocuments();

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const monthlyRevenueResult = await Payment.aggregate([
      { $match: { createdAt: { $gte: startOfMonth }, status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const monthlyRevenue = monthlyRevenueResult[0]?.total || 0;

    // Recent registrations
    const recentMembers = await Member.find()
      .populate('user', 'name email avatar createdAt')
      .populate('membershipPlan', 'name type')
      .sort({ createdAt: -1 })
      .limit(5);

    // Today's attendance count
    const today = new Date();
    const todayStart = new Date(today.setHours(0, 0, 0, 0));
    const todayEnd = new Date(today.setHours(23, 59, 59, 999));
    const todayAttendance = await Attendance.countDocuments({
      date: { $gte: todayStart, $lte: todayEnd },
      status: 'present',
    });

    // Monthly member growth chart (last 6 months)
    const memberGrowth = [];
    for (let i = 5; i >= 0; i--) {
      const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      const count = await Member.countDocuments({ createdAt: { $lte: end } });
      memberGrowth.push({
        month: start.toLocaleString('default', { month: 'short' }),
        members: count,
      });
    }

    // Revenue chart (last 6 months)
    const revenueChart = [];
    for (let i = 5; i >= 0; i--) {
      const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      const result = await Payment.aggregate([
        { $match: { createdAt: { $gte: start, $lte: end }, status: 'paid' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]);
      revenueChart.push({
        month: start.toLocaleString('default', { month: 'short' }),
        revenue: result[0]?.total || 0,
      });
    }

    res.json({
      success: true,
      stats: { totalMembers, activeMembers, totalTrainers, monthlyRevenue, todayAttendance },
      recentMembers,
      memberGrowth,
      revenueChart,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
