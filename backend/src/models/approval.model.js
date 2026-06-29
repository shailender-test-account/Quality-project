import mongoose from "mongoose";

const ApprovalSchema = new mongoose.Schema({
  qaData: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'QAData',
    required: true
  },
  reviewer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reviewerRole: {
    type: String,
    enum: ['qa', 'management', 'admin'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'send_back'],
    default: 'pending'
  },
  remarks: {
    type: String,
    trim: true
  },
  reviewDate: {
    type: Date,
    default: Date.now
  },
  actionDate: {
    type: Date
  },
  approvalLevel: {
    type: Number,
    default: 1
  },
  attachments: [{
    filename: String,
    path: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  history: [{
    status: String,
    remarks: String,
    actionBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    actionDate: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

export const Approvalmodel = mongoose.model('Approval', ApprovalSchema);