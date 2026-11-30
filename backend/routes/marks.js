const express = require('express');
const Marks = require('../models/Marks');
const Subject = require('../models/Subject');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get marks for a student
router.get('/student/:studentId', auth, async (req, res) => {
  try {
    const { subjectId } = req.query;
    const filter = { studentId: req.params.studentId };
    if (subjectId) filter.subjectId = subjectId;

    const marks = await Marks.find(filter)
      .populate('subjectId', 'subjectName code');

    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all marks for a subject (Faculty)
router.get('/subject/:subjectId', auth, authorize('Faculty'), async (req, res) => {
  try {
    const marks = await Marks.find({ subjectId: req.params.subjectId })
      .populate('studentId', 'name email')
      .populate('subjectId', 'subjectName code');

    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create or update marks (Faculty only)
router.post('/', auth, authorize('Faculty'), async (req, res) => {
  try {
    const { studentId, subjectId, marks, maxMarks } = req.body;

    if (!studentId || !subjectId || marks === undefined) {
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

    const marksData = {
      studentId,
      subjectId,
      marks,
      maxMarks: maxMarks || 100
    };

    const existingMarks = await Marks.findOne({ studentId, subjectId });

    if (existingMarks) {
      existingMarks.marks = marks;
      existingMarks.maxMarks = maxMarks || existingMarks.maxMarks;
      await existingMarks.save();
      await existingMarks.populate('studentId', 'name email');
      await existingMarks.populate('subjectId', 'subjectName code');
      return res.json(existingMarks);
    }

    const newMarks = new Marks(marksData);
    await newMarks.save();
    await newMarks.populate('studentId', 'name email');
    await newMarks.populate('subjectId', 'subjectName code');

    res.status(201).json(newMarks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete marks (Faculty)
router.delete('/:id', auth, authorize('Faculty'), async (req, res) => {
  try {
    const marks = await Marks.findById(req.params.id);
    if (!marks) {
      return res.status(404).json({ message: 'Marks not found' });
    }

    const subject = await Subject.findById(marks.subjectId);
    if (subject.assignedFaculty.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You are not assigned to this subject' });
    }

    await Marks.findByIdAndDelete(req.params.id);
    res.json({ message: 'Marks deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


