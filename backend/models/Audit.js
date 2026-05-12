const mongoose = require('mongoose');

const AuditSchema = new mongoose.Schema({
  tools: [{
    id: String,
    name: String,
    plan: String,
    spend: Number,
    seats: Number
  }],
  useCase: String,
  recommendations: [{
    toolId: String,
    toolName: String,
    currentPlan: String,
    recommendedPlan: String,
    reasoning: String,
    estimatedSavings: Number
  }],
  savings: {
    monthly: Number,
    annual: Number
  },
  aiSummary: String,
  publicShareId: {
    type: String,
    unique: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Audit', AuditSchema);
