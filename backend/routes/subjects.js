const express = require('express');
const Subject = require('../models/Subject');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all subjects
router.get('/', auth, async (req, res) => {
  try {
    const subjects = await Subject.find().populate('assignedFaculty', 'name email');
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get subject by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id).populate('assignedFaculty', 'name email');
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }
    res.json(subject);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create subject (Admin only)
router.post('/', auth, authorize('Admin'), async (req, res) => {
  try {
    const { subjectName, code, assignedFaculty } = req.body;

    if (!subjectName || !code || !assignedFaculty) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const subject = new Subject({ subjectName, code, assignedFaculty });
    await subject.save();
    await subject.populate('assignedFaculty', 'name email');

    res.status(201).json(subject);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update subject (Admin only)
router.put('/:id', auth, authorize('Admin'), async (req, res) => {
  try {
    const { subjectName, code, assignedFaculty } = req.body;
    const updateData = {};

    if (subjectName) updateData.subjectName = subjectName;
    if (code) updateData.code = code;
    if (assignedFaculty) updateData.assignedFaculty = assignedFaculty;

    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('assignedFaculty', 'name email');

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    res.json(subject);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete subject (Admin only)
router.delete('/:id', auth, authorize('Admin'), async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }
    res.json({ message: 'Subject deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


