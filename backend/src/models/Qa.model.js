import mongoose from "mongoose";

const QADataSchema = new mongoose.Schema({
  submissionCode: {
    type: String,
    unique: true,
    required: true
  },
  period: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ReportingPeriod',
    required: true
  },
  site: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Site',
    required: true
  },
  bu: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BU',
    required: true
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // QA Metrics (customizable based on your needs)
  metrics: {
    totalAudits: {
      type: Number,
      required: true,
      min: 0
    },
    passedAudits: {
      type: Number,
      required: true,
      min: 0
    },
    failedAudits: {
      type: Number,
      required: true,
      min: 0
    },
    criticalFindings: {
      type: Number,
      default: 0,
      min: 0
    },
    majorFindings: {
      type: Number,
      default: 0,
      min: 0
    },
    minorFindings: {
      type: Number,
      default: 0,
      min: 0
    },
    observations: {
      type: Number,
      default: 0,
      min: 0
    },
    complianceScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    }
  },
  // Additional fields
  comments: {
    type: String,
    trim: true
  },
  attachments: [{
    filename: String,
    path: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  status: {
    type: String,
    enum: ['draft', 'submitted', 'under_review', 'approved', 'rejected', 'send_back'],
    default: 'draft'
  },
  acknowledgment: {
    generated: {
      type: Boolean,
      default: false
    },
    acknowledgmentNumber: String,
    generatedAt: Date
  },
  submittedAt: {
    type: Date
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Pre-save middleware to generate submission code
QADataSchema.pre('save', async function(next) {
  if (this.isNew) {
    const count = await mongoose.model('QAData').countDocuments();
    this.submissionCode = `QA-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

export const Qamodel = mongoose.model('QAData', QADataSchema);