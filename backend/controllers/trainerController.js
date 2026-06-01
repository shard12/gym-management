const User = require('../models/User');
const Trainer = require('../models/Trainer');
const Member = require('../models/Member');

// @desc    Get all trainers
// @route   GET /api/trainers
// @access  Private
exports.getAllTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find()
      .populate('user', 'name email phone avatar isActive')
      .populate({ path: 'assignedMembers', populate: { path: 'user', select: 'name email' } })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: trainers.length, trainers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get single trainer
// @route   GET /api/trainers/:id
// @access  Private
exports.getTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id)
      .populate('user', '-password')
      .populate({ path: 'assignedMembers', populate: { path: 'user', select: 'name email phone avatar' } });

    if (!trainer) return res.status(404).json({ success: false, message: 'Trainer not found' });

    res.json({ success: true, trainer });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get trainer by user ID
// @route   GET /api/trainers/user/:userId
// @access  Private
exports.getTrainerByUserId = async (req, res) => {
  try {
    const trainer = await Trainer.findOne({ user: req.params.userId })
      .populate('user', '-password')
      .populate({ path: 'assignedMembers', populate: { path: 'user', select: 'name email phone avatar' } });

    if (!trainer) return res.status(404).json({ success: false, message: 'Trainer not found' });

    res.json({ success: true, trainer });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Update trainer
// @route   PUT /api/trainers/:id
// @access  Admin
exports.updateTrainer = async (req, res) => {
  try {
    const { name, email, phone, specialization, experience, bio, certifications, schedule, salary, isAvailable } = req.body;

    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) return res.status(404).json({ success: false, message: 'Trainer not found' });

    if (name || email || phone) {
      await User.findByIdAndUpdate(trainer.user, { name, email, phone });
    }

    const updated = await Trainer.findByIdAndUpdate(
      req.params.id,
      { specialization, experience, bio, certifications, schedule, salary, isAvailable },
      { new: true }
    ).populate('user', '-password');

    res.json({ success: true, trainer: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Delete trainer
// @route   DELETE /api/trainers/:id
// @access  Admin
exports.deleteTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) return res.status(404).json({ success: false, message: 'Trainer not found' });

    await User.findByIdAndDelete(trainer.user);
    await Trainer.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Trainer deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Assign member to trainer
// @route   POST /api/trainers/:id/assign/:memberId
// @access  Admin
exports.assignMember = async (req, res) => {
  try {
    const trainer = await Trainer.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { assignedMembers: req.params.memberId } },
      { new: true }
    );
    await Member.findByIdAndUpdate(req.params.memberId, { trainer: req.params.id });

    res.json({ success: true, message: 'Member assigned to trainer', trainer });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
