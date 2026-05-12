const mongoose = require('mongoose');

const PricingSchema = new mongoose.Schema({
  toolId: { type: String, required: true, unique: true },
  toolName: { type: String, required: true },
  plans: [{
    name: String,
    price: Number,
    billingPeriod: { type: String, enum: ['monthly', 'annual'] },
    features: [String],
    maxSeats: Number, // null or undefined if unlimited
    isEnterprise: Boolean
  }]
}, { timestamps: true });

module.exports = mongoose.model('Pricing', PricingSchema);
