const Pricing = require('../models/Pricing');

exports.getPricing = async (req, res) => {
  try {
    // Return some mock data if DB is empty, or fetch from DB
    const pricings = await Pricing.find({});
    res.json(pricings);
  } catch (error) {
    console.error('Pricing error:', error);
    res.status(500).json({ error: 'Failed to fetch pricing' });
  }
};
