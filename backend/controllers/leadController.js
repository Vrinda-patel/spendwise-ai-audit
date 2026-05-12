const Lead = require('../models/Lead');

exports.captureLead = async (req, res) => {
  try {
    const { email, auditId } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const lead = await Lead.create({ email, auditId });
    res.status(201).json({ message: 'Lead captured successfully', leadId: lead._id });
  } catch (error) {
    console.error('Lead capture error:', error);
    res.status(500).json({ error: 'Failed to capture lead' });
  }
};
