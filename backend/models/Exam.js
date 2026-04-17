const mongoose = require('mongoose');

const examSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  questions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question'
  }],
  totalQuestions: {
    type: Number,
    default: 0
  },
  totalMarks: {
    type: Number,
    required: true,
    default: 100
  },
  passingMarks: {
    type: Number,
    required: true,
    default: 40
  },
  
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    required: true,
    
  },
  
  maxAttempts: {
    type: Number,
    default: 1,
    min: 1
  },
  randomizeQuestions: {
    type: Boolean,
    default: true
  },
  randomizeOptions: {
    type: Boolean,
    default: true
  },
  negativeMarking: {
    type: Boolean,
    default: false
  },
  negativeMarkingValue: {
    type: Number,
    default: 0.25
    
  },
  
  showResults: {
    type: Boolean,
    default: true
  },
  showCorrectAnswers: {
    type: Boolean,
    default: true
  },
  showExplanation: {
    type: Boolean,
    default: true
  },
  resultReleaseDate: {
    type: Date,
    default: null
    
  },
  
  lockdownMode: {
    type: Boolean,
    default: false
    
  },
  requireWebcam: {
    type: Boolean,
    default: false
  },
  requireProctoring: {
    type: Boolean,
    default: false
  },
  
  status: {
    type: String,
    enum: ['draft', 'published', 'scheduled', 'ongoing', 'completed', 'archived'],
    default: 'draft'
  },
  
  instructions: {
    type: String,
    default: ''
  },
  
  submissions: [{
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    answers: [{
      questionId: mongoose.Schema.Types.ObjectId,
      selectedAnswer: mongoose.Schema.Types.Mixed
    }],
    score: Number,
    submittedAt: Date
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});


examSchema.index({ course: 1 });
examSchema.index({ instructor: 1 });
examSchema.index({ status: 1 });
examSchema.index({ startDate: 1, endDate: 1 });

module.exports = mongoose.model('Exam', examSchema);
