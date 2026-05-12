const Audit = require('../models/Audit');
const auditEngine = require('../services/auditEngine');
const crypto = require('crypto');
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key' // Don't throw if missing immediately
});

exports.createAudit = async (req, res) => {
  try {
    const { tools, useCase } = req.body;
    
    if (!tools || !Array.isArray(tools)) {
      return res.status(400).json({ error: 'Tools array is required' });
    }

    // Run audit logic
    const { recommendations, savings } = auditEngine.runAudit(tools, useCase);

    // Create unique share ID
    const publicShareId = crypto.randomBytes(8).toString('hex');

    const audit = await Audit.create({
      tools,
      useCase,
      recommendations,
      savings,
      publicShareId
    });

    res.status(201).json({ audit });
  } catch (error) {
    console.error('Audit creation error:', error);
    res.status(500).json({ error: 'Failed to create audit' });
  }
};

exports.getAudit = async (req, res) => {
  try {
    const { id } = req.params;
    
    let audit;
    if (id.length === 16) {
      // It's a public share ID
      audit = await Audit.findOne({ publicShareId: id });
    } else {
      // It's a Mongo Object ID
      audit = await Audit.findById(id);
    }

    if (!audit) {
      return res.status(404).json({ error: 'Audit not found' });
    }

    res.json({ audit });
  } catch (error) {
    console.error('Get audit error:', error);
    res.status(500).json({ error: 'Failed to fetch audit' });
  }
};

exports.generateSummary = async (req, res) => {
  try {
    const { auditId } = req.body;
    const audit = await Audit.findById(auditId);
    
    if (!audit) {
      return res.status(404).json({ error: 'Audit not found' });
    }

    if (audit.aiSummary) {
      return res.json({ summary: audit.aiSummary });
    }

    let summary = '';
    
    // Attempt OpenAI generation
    if (process.env.OPENAI_API_KEY) {
      try {
        const prompt = `
          You are an AI Spend Audit assistant. Write a 100-word professional summary for a startup.
          They use these tools: ${audit.tools.map(t => t.name).join(', ')}.
          Their use case is: ${audit.useCase || 'General'}.
          We found ${audit.recommendations.length} optimization opportunities.
          Estimated monthly savings: $${audit.savings.monthly}.
          Explain overspending clearly and suggest optimization strategy briefly.
        `;

        const response = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 150,
          temperature: 0.7
        });

        summary = response.choices[0].message.content.trim();
      } catch (aiError) {
        console.error('OpenAI Error:', aiError.message);
        // Fallback to deterministic summary
      }
    }

    // Deterministic fallback
    if (!summary) {
      summary = `Based on our analysis of your AI stack (${audit.tools.length} tools), we've identified $${audit.savings.monthly} in potential monthly savings. `;
      if (audit.recommendations.length > 0) {
        summary += `We found ${audit.recommendations.length} specific optimization opportunities, primarily by adjusting plan tiers to better match your team size and usage. We recommend reviewing your current subscriptions and implementing the suggested downgrades or provider switches to optimize your burn rate while maintaining capabilities.`;
      } else {
        summary += `Your current AI tool allocation appears to be relatively optimized for your stated use case. Continue monitoring seat usage and API volumes to maintain efficiency.`;
      }
    }

    audit.aiSummary = summary;
    await audit.save();

    res.json({ summary });
  } catch (error) {
    console.error('Generate summary error:', error);
    res.status(500).json({ error: 'Failed to generate summary' });
  }
};
