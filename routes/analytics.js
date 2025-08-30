const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Marks = require('../models/Marks');
const Attendance = require('../models/Attendance');

// GET dashboard analytics
router.get('/dashboard', async (req, res) => {
  try {
    // Total students
    const totalStudents = await Student.countDocuments();

    // Average score calculation
    const marksAgg = await Marks.aggregate([
      {
        $group: {
          _id: null,
          averageScore: { $avg: { $multiply: [{ $divide: ['$marks', '$maxMarks'] }, 100] } },
          totalMarks: { $sum: 1 }
        }
      }
    ]);

    const averageScore = marksAgg.length > 0 ? marksAgg[0].averageScore.toFixed(2) : 0;

    // Pass/Fail calculation (assuming 40% is passing)
    const passFailStats = await Marks.aggregate([
      {
        $addFields: {
          percentage: { $multiply: [{ $divide: ['$marks', '$maxMarks'] }, 100] }
        }
      },
      {
        $group: {
          _id: null,
          totalEntries: { $sum: 1 },
          passed: {
            $sum: {
              $cond: [{ $gte: ['$percentage', 40] }, 1, 0]
            }
          }
        }
      }
    ]);

    const passPercentage = passFailStats.length > 0 
      ? ((passFailStats[0].passed / passFailStats[0].totalEntries) * 100).toFixed(2)
      : 0;

    // Real attendance calculation
    const attendanceStats = await Attendance.aggregate([
      {
        $group: {
          _id: null,
          totalRecords: { $sum: 1 },
          presentRecords: {
            $sum: {
              $cond: [{ $eq: ['$status', 'Present'] }, 1, 0]
            }
          }
        }
      }
    ]);

    const attendancePercentage = attendanceStats.length > 0 
      ? ((attendanceStats[0].presentRecords / attendanceStats[0].totalRecords) * 100).toFixed(2)
      : 0;

    // Students at risk (attendance < 75%)
    const studentsAtRisk = await Attendance.aggregate([
      {
        $group: {
          _id: '$studentId',
          totalClasses: { $sum: 1 },
          presentClasses: {
            $sum: {
              $cond: [{ $eq: ['$status', 'Present'] }, 1, 0]
            }
          }
        }
      },
      {
        $addFields: {
          attendancePercentage: { $multiply: [{ $divide: ['$presentClasses', '$totalClasses'] }, 100] }
        }
      },
      {
        $match: {
          attendancePercentage: { $lt: 75 }
        }
      },
      {
        $lookup: {
          from: 'students',
          localField: '_id',
          foreignField: '_id',
          as: 'student'
        }
      },
      { $unwind: '$student' },
      {
        $project: {
          name: '$student.name',
          rollNumber: '$student.rollNumber',
          attendancePercentage: { $round: ['$attendancePercentage', 2] }
        }
      }
    ]);

    // Top 5 students by average performance
    const topStudents = await Marks.aggregate([
      {
        $addFields: {
          percentage: { $multiply: [{ $divide: ['$marks', '$maxMarks'] }, 100] }
        }
      },
      {
        $group: {
          _id: '$studentId',
          averagePercentage: { $avg: '$percentage' }
        }
      },
      { $sort: { averagePercentage: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'students',
          localField: '_id',
          foreignField: '_id',
          as: 'student'
        }
      },
      { $unwind: '$student' },
      {
        $project: {
          name: '$student.name',
          rollNumber: '$student.rollNumber',
          averagePercentage: { $round: ['$averagePercentage', 2] }
        }
      }
    ]);

    // Subject-wise average scores
    const subjectWiseScores = await Marks.aggregate([
      {
        $addFields: {
          percentage: { $multiply: [{ $divide: ['$marks', '$maxMarks'] }, 100] }
        }
      },
      {
        $group: {
          _id: '$subject',
          averageScore: { $avg: '$percentage' }
        }
      },
      {
        $project: {
          subject: '$_id',
          averageScore: { $round: ['$averageScore', 2] }
        }
      },
      { $sort: { averageScore: -1 } }
    ]);

    res.json({
      totalStudents,
      averageScore: parseFloat(averageScore),
      passPercentage: parseFloat(passPercentage),
      attendancePercentage: parseFloat(attendancePercentage),
      topStudents,
      subjectWiseScores,
      weakSubjects: subjectWiseScores.filter(subject => subject.averageScore < 40),
      studentsAtRisk
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;