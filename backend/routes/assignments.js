const express = require('express');
const Assignment = require('../models/Assignment');
const Subject = require('../models/Subject');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all assignments
router.get('/', auth, async (req, res) => {
  try {
    const { subjectId, studentId } = req.query;
    const filter = {};

    if (subjectId) filter.subjectId = subjectId;
    if (studentId) {
      filter['submissions.studentId'] = studentId;
    }

    const assignments = await Assignment.find(filter)
      .populate('subjectId', 'subjectName code')
      .populate('createdBy', 'name email')
      .populate('submissions.studentId', 'name email')
      .sort({ createdAt: -1 });

    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get assignment by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id)
      .populate('subjectId', 'subjectName code')
      .populate('createdBy', 'name email')
      .populate('submissions.studentId', 'name email');

    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    res.json(assignment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create assignment (Faculty only)
router.post('/', auth, authorize('Faculty'), async (req, res) => {
  try {
    const { title, description, subjectId, file } = req.body;

    if (!title || !subjectId) {
      return res.status(400).json({ message: 'Please provide title and subjectId' });
    }

    // Check if faculty is assigned to this subject
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    if (subject.assignedFaculty.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You are not assigned to this subject' });
    }

    const assignment = new Assignment({
      title,
      description,
      subjectId,
      file,
      createdBy: req.user._id
    });

    await assignment.save();
    await assignment.populate('subjectId', 'subjectName code');
    await assignment.populate('createdBy', 'name email');

    res.status(201).json(assignment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Submit assignment (Student)
router.post('/:id/submit', auth, async (req, res) => {
  try {
    if (req.user.role !== 'Student') {
      return res.status(403).json({ message: 'Only students can submit assignments' });
    }

    const { fileUrl, text } = req.body;

    if (!fileUrl && !text) {
      return res.status(400).json({ message: 'Please provide fileUrl or text' });
    }

    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    // Check if already submitted
    const existingSubmission = assignment.submissions.find(
      sub => sub.studentId.toString() === req.user._id.toString()
    );

    if (existingSubmission) {
      existingSubmission.fileUrl = fileUrl || existingSubmission.fileUrl;
      existingSubmission.text = text || existingSubmission.text;
      existingSubmission.submittedAt = new Date();
      await assignment.save();
    } else {
      assignment.submissions.push({
        studentId: req.user._id,
        fileUrl,
        text,
        submittedAt: new Date()
      });
      await assignment.save();
    }

    await assignment.populate('subjectId', 'subjectName code');
    await assignment.populate('submissions.studentId', 'name email');

    res.json(assignment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete assignment (Faculty)
router.delete('/:id', auth, authorize('Faculty'), async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: 'Assignment not found' });
    }

    if (assignment.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own assignments' });
    }

    await Assignment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Assignment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;


