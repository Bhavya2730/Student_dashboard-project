const mongoose = require('mongoose');

const marksSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  marks: {
    type: Number,
    required: true
  },
  maxMarks: {
    type: Number,
    required: true,
    default: 100
  },
  examType: {
    type: String,
    required: true,
    enum: ['Quiz', 'Assignment', 'Mid-term', 'Final', 'Project']
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

marksSchema.virtual('percentage').get(function() {
  return ((this.marks / this.maxMarks) * 100).toFixed(2);
});

marksSchema.virtual('grade').get(function() {
  const percentage = (this.marks / this.maxMarks) * 100;
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B';
  if (percentage >= 60) return 'C';
  if (percentage >= 50) return 'D';
  return 'F';
});

marksSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Marks', marksSchema);