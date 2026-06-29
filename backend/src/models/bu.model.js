import mongoose from "mongoose";

const BUSchema = new mongoose.Schema({
  buCode: {
    type: String,
    required: [true, 'Please provide BU code'],
    unique: true,
    trim: true,
    uppercase: true
  },
  buName: {
    type: String,
    required: [true, 'Please provide BU name'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  head: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

export const Bumodel= mongoose.model('BU', BUSchema);