const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  auditId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Audit'
  }
}, { timestamps: true });

module.exports = mongoose.model('Lead', LeadSchema);
