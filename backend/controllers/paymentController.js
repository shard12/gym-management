const Payment = require('../models/Payment');
const Member = require('../models/Member');
const MembershipPlan = require('../models/MembershipPlan');

// @desc    Create payment
// @route   POST /api/payments
// @access  Admin
exports.createPayment = async (req, res) => {
  try {
    const { memberId, membershipPlanId, amount, paymentMethod, notes } = req.body;

    const plan = await MembershipPlan.findById(membershipPlanId);
    const validFrom = new Date();
    const validTo = new Date();
    if (plan) validTo.setMonth(validTo.getMonth() + plan.duration);

    const payment = await Payment.create({
      member: memberId,
      membershipPlan: membershipPlanId,
      amount,
      paymentMethod: paymentMethod || 'cash',
      status: 'paid',
      validFrom,
      validTo,
      notes,
    });

    // Update member status and renewal date
    await Member.findByIdAndUpdate(memberId, {
      membershipStatus: 'active',
      membershipPlan: membershipPlanId,
      renewalDate: validTo,
    });

    const populated = await Payment.findById(payment._id)
      .populate({ path: 'member', populate: { path: 'user', select: 'name email' } })
      .populate('membershipPlan', 'name type price');

    res.status(201).json({ success: true, payment: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all payments
// @route   GET /api/payments
// @access  Admin
exports.getAllPayments = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const total = await Payment.countDocuments();
    const payments = await Payment.find()
      .populate({ path: 'member', populate: { path: 'user', select: 'name email' } })
      .populate('membershipPlan', 'name type price')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, count: total, payments, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get member payments
// @route   GET /api/payments/member/:memberId
// @access  Private
exports.getMemberPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ member: req.params.memberId })
      .populate('membershipPlan', 'name type price duration')
      .sort({ createdAt: -1 });

    res.json({ success: true, payments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get revenue stats
// @route   GET /api/payments/revenue
// @access  Admin
exports.getRevenue = async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const monthlyRevenue = await Payment.aggregate([
      { $match: { createdAt: { $gte: startOfMonth }, status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    // Last 6 months chart data
    const chartData = [];
    for (let i = 5; i >= 0; i--) {
      const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      const result = await Payment.aggregate([
        { $match: { createdAt: { $gte: start, $lte: end }, status: 'paid' } },
        { $group: { _id: null, total: { $sum: '$amount' } } },
      ]);
      chartData.push({
        month: start.toLocaleString('default', { month: 'short' }),
        revenue: result[0]?.total || 0,
      });
    }

    res.json({
      success: true,
      monthlyRevenue: monthlyRevenue[0]?.total || 0,
      chartData,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
