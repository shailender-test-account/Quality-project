import mongoose from "mongoose";

const ReportingPeriodSchema = new mongoose.Schema({
  periodCode: {
    type: String,
    required: [true, 'Please provide period code'],
    unique: true,
    trim: true
  },
  year: {
    type: Number,
    required: true
  },
  month: {
    type: Number,
    required: true,
    min: 1,
    max: 12
  },
  monthName: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  cutOffDate: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isClosed: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});
export const Reportingmodel = mongoose.model('ReportingPeriod', ReportingPeriodSchema);