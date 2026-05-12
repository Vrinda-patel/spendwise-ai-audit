// Deterministic Audit Engine

const RECOMMENDED_PLANS = {
  chatgpt: [
    { name: 'Plus', maxSeats: 1, price: 20 },
    { name: 'Team', maxSeats: 149, price: 25 }, // billed annually equivalent usually, let's simplify to 25/mo/seat
    { name: 'Enterprise', maxSeats: Infinity, price: 60 } // dummy price
  ],
  claude: [
    { name: 'Pro', maxSeats: 1, price: 20 },
    { name: 'Team', maxSeats: 149, price: 30 },
    { name: 'Enterprise', maxSeats: Infinity, price: 70 }
  ],
  cursor: [
    { name: 'Pro', maxSeats: 1, price: 20 },
    { name: 'Business', maxSeats: Infinity, price: 40 }
  ],
  copilot: [
    { name: 'Individual', maxSeats: 1, price: 10 },
    { name: 'Business', maxSeats: Infinity, price: 19 },
    { name: 'Enterprise', maxSeats: Infinity, price: 39 }
  ],
  gemini: [
    { name: 'Advanced', maxSeats: 1, price: 20 },
    { name: 'Business', maxSeats: Infinity, price: 30 }
  ],
  windsurf: [
    { name: 'Pro', maxSeats: 1, price: 20 },
    { name: 'Team', maxSeats: Infinity, price: 35 }
  ]
};

const calculateSavings = (tool) => {
  const { id, name, plan, spend, seats } = tool;
  const toolId = id.toLowerCase();
  
  let recommendation = null;
  let estimatedSavings = 0;
  let recommendedPlan = plan;
  let reasoning = 'Current plan is optimal.';

  // Check for Team size vs Enterprise logic
  if (seats <= 2 && plan.toLowerCase().includes('enterprise')) {
    recommendedPlan = 'Pro/Team';
    reasoning = `Enterprise plan is unnecessary for ${seats} seats. Downgrading to a Pro or Team plan is recommended.`;
    
    // Estimate savings: Enterprise might be $60/user, Pro might be $20/user
    const currentEst = spend || (60 * seats);
    const newEst = 25 * seats; // approx team price
    if (currentEst > newEst) {
      estimatedSavings = currentEst - newEst;
    }
  } 
  else if (seats === 1 && plan.toLowerCase().includes('team')) {
    recommendedPlan = 'Pro/Individual';
    reasoning = `Team plans typically require minimum 2 seats or are over-featured for solo users.`;
    const currentEst = spend || 30;
    const newEst = 20;
    if (currentEst > newEst) {
      estimatedSavings = currentEst - newEst;
    }
  }

  // Check for API overspending
  if (['openai api', 'anthropic api'].includes(toolId) || name.toLowerCase().includes('api')) {
    if (spend > 1000) {
      recommendation = {
        toolId,
        toolName: name,
        currentPlan: 'Pay-as-you-go',
        recommendedPlan: 'Credex / Volume Discount',
        reasoning: `Your API spend (${spend}/mo) is high. You should negotiate a volume discount or use a provider like Credex for optimized routing and caching.`,
        estimatedSavings: spend * 0.2 // Estimate 20% savings with caching/discounts
      };
      return recommendation;
    }
  }

  // Fallback heuristic: If spend per seat is significantly higher than standard Pro plan
  if (!recommendation && spend > 0 && seats > 0) {
    const costPerSeat = spend / seats;
    if (costPerSeat > 30 && seats < 5) {
      recommendation = {
        toolId,
        toolName: name,
        currentPlan: plan,
        recommendedPlan: 'Consolidated Pro Plan',
        reasoning: `Cost per seat ($${costPerSeat.toFixed(2)}) is higher than standard Pro tiers ($20-$30). Review active usage and ghost seats.`,
        estimatedSavings: (costPerSeat - 25) * seats
      };
      return recommendation;
    }
  }

  if (estimatedSavings > 0) {
    recommendation = {
      toolId,
      toolName: name,
      currentPlan: plan,
      recommendedPlan,
      reasoning,
      estimatedSavings
    };
  }

  return recommendation;
};

exports.runAudit = (tools, useCase) => {
  const recommendations = [];
  let totalMonthlySavings = 0;

  tools.forEach(tool => {
    const rec = calculateSavings(tool);
    if (rec) {
      recommendations.push(rec);
      totalMonthlySavings += rec.estimatedSavings;
    }
  });

  return {
    recommendations,
    savings: {
      monthly: totalMonthlySavings,
      annual: totalMonthlySavings * 12
    }
  };
};
