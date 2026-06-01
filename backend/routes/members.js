const express = require('express');
const router = express.Router();
const { getAllMembers, getMember, getMemberByUserId, updateMember, deleteMember, getMemberAttendance } = require('../controllers/memberController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, authorize('admin', 'trainer'), getAllMembers);
router.get('/user/:userId', protect, getMemberByUserId);
router.get('/:id', protect, getMember);
router.put('/:id', protect, authorize('admin'), updateMember);
router.delete('/:id', protect, authorize('admin'), deleteMember);
router.get('/:id/attendance', protect, getMemberAttendance);

module.exports = router;
