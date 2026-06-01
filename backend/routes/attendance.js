const express = require('express');
const router = express.Router();
const { markAttendance, getAttendance, getMemberReport } = require('../controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('admin', 'trainer'), markAttendance);
router.get('/', protect, authorize('admin', 'trainer'), getAttendance);
router.get('/report/:memberId', protect, getMemberReport);

module.exports = router;
