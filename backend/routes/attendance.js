const express = require('express');
const Attendance = require('../models/Attendance');
const Subject = require('../models/Subject');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get attendance for a student
router.get('/student/:studentId', auth, async (req, res) => {
  try {
    const { subjectId } = req.query;
    const filter = { studentId: req.params.studentId };
    if (subjectId) filter.subjectId = subjectId;

    const attendanceRecords = await Attendance.find(filter)
      .populate('subjectId', 'subjectName code')
      .sort({ date: -1 });

    // Calculate percentage
    if (subjectId) {
      const total = attendanceRecords.length;
      const present = attendanceRecords.filter(a => a.status === 'Present').length;
      const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0;

      res.json({
        records: attendanceRecords,
        total,
        present,
        absent: total - present,
        percentage: parseFloat(percentage)
      });
    } else {
      // Group by subject
      const subjectMap = {};
      attendanceRecords.forEach(record => {
        const subId = record.subjectId._id.toString();
        if (!subjectMap[subId]) {
          subjectMap[subId] = {
            subject: record.subjectId,
            records: [],
            total: 0,
            present: 0
          };
        }
        subjectMap[subId].records.push(record);
        subjectMap[subId].total++;
        if (record.status === 'Present') {
          subjectMap[subId].present++;
        }
      });

      const result = Object.values(subjectMap).map(item => ({
        subject: item.subject,
        total: item.total,
        present: item.present,
        absent: item.total - item.present,
        percentage: item.total > 0 ? parseFloat(((item.present / item.total) * 100).toFixed(2)) : 0
      }));

      res.json(result);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Mark attendance (Faculty only)
router.post('/', auth, authorize('Faculty'), async (req, res) => {
  try {
    const { studentId, subjectId, date, status } = req.body;

    if (!studentId || !subjectId || !date || !status) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if faculty is assigned to this subject
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    if (subject.assignedFaculty.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You are not assigned to this subject' });
    }

    // Check if attendance already exists for this date
    const existing = await Attendance.findOne({
      studentId,
      subjectId,
      date: new Date(date)
    });

    if (existing) {
      existing.status = status;
      await existing.save();
      await existing.populate('subjectId', 'subjectName code');
      await existing.populate('studentId', 'name email');
      return res.json(existing);
    }

    const attendance = new Attendance({
      studentId,
      subjectId,
      date: new Date(date),
      status
    });

    await attendance.save();
    await attendance.populate('subjectId', 'subjectName code');
    await attendance.populate('studentId', 'name email');

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get attendance for a subject (Faculty)
router.get('/subject/:subjectId', auth, authorize('Faculty'), async (req, res) => {
  try {
    const { date } = req.query;
    const filter = { subjectId: req.params.subjectId };
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      filter.date = { $gte: startDate, $lte: endDate };
    }

    const attendanceRecords = await Attendance.find(filter)
      .populate('studentId', 'name email')
      .populate('subjectId', 'subjectName code')
      .sort({ date: -1 });

    res.json(attendanceRecords);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


