const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// GET all attendance
router.get('/', async (req, res) => {
  try {
    const attendance = await Attendance.find()
      .populate('studentId', 'name rollNumber class')
      .sort({ date: -1 });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE attendance record
router.post('/', async (req, res) => {
  try {
    const attendance = new Attendance(req.body);
    const savedAttendance = await attendance.save();
    await savedAttendance.populate('studentId', 'name rollNumber class');
    res.status(201).json(savedAttendance);
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Attendance already recorded for this student, subject, and date' });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
});

// BULK create attendance for multiple students
router.post('/bulk', async (req, res) => {
  try {
    const { attendanceRecords } = req.body;
    const savedRecords = [];
    const errors = [];

    for (const record of attendanceRecords) {
      try {
        const attendance = new Attendance(record);
        const saved = await attendance.save();
        savedRecords.push(saved);
      } catch (error) {
        if (error.code === 11000) {
          errors.push(`Duplicate entry for student ${record.studentId}`);
        } else {
          errors.push(error.message);
        }
      }
    }

    res.json({
      message: `Successfully recorded ${savedRecords.length} attendance entries`,
      saved: savedRecords.length,
      errors: errors
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE attendance
router.delete('/:id', async (req, res) => {
  try {
    const attendance = await Attendance.findByIdAndDelete(req.params.id);
    if (!attendance) {
      return res.status(404).json({ message: 'Attendance record not found' });
    }
    res.json({ message: 'Attendance record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;