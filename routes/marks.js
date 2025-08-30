const express = require('express');
const router = express.Router();
const multer = require('multer');
const Papa = require('papaparse');
const fs = require('fs');
const Marks = require('../models/Marks');
const Student = require('../models/Student');

// Configure multer for CSV uploads
const upload = multer({ dest: 'uploads/' });

// GET all marks
router.get('/', async (req, res) => {
  try {
    const marks = await Marks.find().populate('studentId', 'name rollNumber class').sort({ date: -1 });
    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE new marks entry
router.post('/', async (req, res) => {
  try {
    const marks = new Marks(req.body);
    const savedMarks = await marks.save();
    await savedMarks.populate('studentId', 'name rollNumber class');
    res.status(201).json(savedMarks);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// BULK upload marks via CSV
router.post('/upload', upload.single('csvFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No CSV file uploaded' });
    }

    const csvData = fs.readFileSync(req.file.path, 'utf8');
    const parsedData = Papa.parse(csvData, { header: true, skipEmptyLines: true });

    const marksArray = [];
    const errors = [];

    for (let i = 0; i < parsedData.data.length; i++) {
      const row = parsedData.data[i];
      try {
        const student = await Student.findOne({ rollNumber: row.rollNumber });
        if (!student) {
          errors.push(`Row ${i + 2}: Student with roll number ${row.rollNumber} not found`);
          continue;
        }

        const marksEntry = {
          studentId: student._id,
          subject: row.subject,
          marks: parseFloat(row.marks),
          maxMarks: parseFloat(row.maxMarks) || 100,
          examType: row.examType || 'Assignment',
          date: row.date ? new Date(row.date) : new Date()
        };

        marksArray.push(marksEntry);
      } catch (error) {
        errors.push(`Row ${i + 2}: ${error.message}`);
      }
    }

    if (marksArray.length > 0) {
      await Marks.insertMany(marksArray);
    }

    fs.unlinkSync(req.file.path);

    res.json({
      message: `Successfully uploaded ${marksArray.length} marks entries`,
      uploaded: marksArray.length,
      errors: errors
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE marks
router.delete('/:id', async (req, res) => {
  try {
    const marks = await Marks.findByIdAndDelete(req.params.id);
    if (!marks) {
      return res.status(404).json({ message: 'Marks entry not found' });
    }
    res.json({ message: 'Marks entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;