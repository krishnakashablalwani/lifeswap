// Decision Simulation Engine
// Calculates success probability, risk factors, and emotional trajectories

export function calculateSuccessProbability(scenario, decisions) {
  let base = scenario.successProbability || 50;
  let modifier = 0;

  decisions.forEach(d => {
    if (d.impact) {
      modifier += (d.impact.happiness - d.impact.stress) * 0.5;
    }
  });

  return Math.min(95, Math.max(10, Math.round(base + modifier)));
}

export function generateEmotionTimeline(scenario, decisions) {
  const data = scenario.emotionData;
  if (!data) return null;

  const modified = {
    labels: [...data.labels],
    happiness: [...data.happiness],
    stress: [...data.stress]
  };

  // Modify based on decisions
  decisions.forEach((d, i) => {
    if (d.impact && i < modified.happiness.length) {
      const startIdx = Math.min(i * 3, modified.happiness.length - 1);
      for (let j = startIdx; j < Math.min(startIdx + 3, modified.happiness.length); j++) {
        modified.happiness[j] = Math.min(100, modified.happiness[j] + (d.impact.happiness - 5) * 2);
        modified.stress[j] = Math.max(0, modified.stress[j] + (d.impact.stress - 5) * 2);
      }
    }
  });

  return modified;
}

export function analyzeConstraints(userProfile, scenario) {
  const constraints = [];

  if (scenario.difficulty === 'Expert') {
    constraints.push({ type: 'warning', text: 'This path requires significant prior experience or resources' });
  }
  if (scenario.riskFactors && scenario.riskFactors.length > 3) {
    constraints.push({ type: 'caution', text: `High complexity: ${scenario.riskFactors.length} identified risk factors` });
  }
  if (scenario.successProbability < 50) {
    constraints.push({ type: 'danger', text: 'Below-average success probability — high risk, high reward' });
  }

  constraints.push({ type: 'info', text: 'This simulation includes realistic setbacks and challenges' });

  return constraints;
}

export function generateRealisticSetbacks(scenario) {
  const setbacks = {
    'london-move': [
      'Your landlord increases rent by 15% after 6 months',
      'A close friend back home has a crisis — you can\'t be there',
      'Your work visa renewal takes 3 months longer than expected'
    ],
    'ai-research': [
      'Your first three paper submissions get rejected',
      'A competing lab publishes similar work — you need to pivot',
      'Funding for your specific research area gets cut'
    ],
    'startup-founder': [
      'Your biggest client churns right before a board meeting',
      'A competitor raises $50M and copies your core feature',
      'Two engineers quit in the same week'
    ],
    'digital-nomad': [
      'Your laptop gets stolen at a co-working space',
      'Immigration rules change — you need to leave within 30 days',
      'A client refuses to pay for completed work'
    ],
    'med-school': [
      'You fail your first major exam and need to retake',
      'A patient outcome during clinical rotations affects you deeply',
      'Student loan interest rates increase significantly'
    ],
    'creative-pivot': [
      'A major commission client ghosts after half the work is done',
      'Your studio lease doubles in price',
      'An art market downturn reduces demand for 3 months'
    ]
  };

  return setbacks[scenario.id] || ['Unexpected challenge arises', 'A setback tests your resolve'];
}

export function generateMultiDimensionalFeedback(scenario, decisions) {
  const successProb = calculateSuccessProbability(scenario, decisions);
  const emotions = generateEmotionTimeline(scenario, decisions);
  const constraints = analyzeConstraints({}, scenario);
  const setbacks = generateRealisticSetbacks(scenario);

  const avgHappiness = emotions ? emotions.happiness.reduce((a, b) => a + b, 0) / emotions.happiness.length : 50;
  const avgStress = emotions ? emotions.stress.reduce((a, b) => a + b, 0) / emotions.stress.length : 50;

  return {
    successProbability: successProb,
    emotionTimeline: emotions,
    constraints,
    setbacks,
    riskLevel: successProb < 40 ? 'High' : successProb < 65 ? 'Medium' : 'Low',
    overallMood: avgHappiness > 75 ? 'Positive' : avgHappiness > 60 ? 'Mixed' : 'Challenging',
    stressLevel: avgStress > 65 ? 'High' : avgStress > 45 ? 'Moderate' : 'Manageable',
    recommendation: successProb > 65
      ? 'This path aligns well with your profile. Proceed with awareness of the identified risks.'
      : successProb > 40
        ? 'This path has significant challenges. Consider building a stronger safety net before committing.'
        : 'This is a high-risk path. Ensure you have fallback options and strong support systems.',
    keyInsight: scenario.strengths ? scenario.strengths[0] : 'Every path has hidden opportunities'
  };
}

// AI Persona chat response generator
export function generatePersonaResponse(persona, userMessage) {
  const responses = {
    greeting: [
      `Hey! I'm ${persona.name}, ${persona.role}. What's on your mind?`,
      `Welcome! I'm ${persona.name}. Feel free to ask me anything about this path.`,
    ],
    advice: [
      `Based on my experience as ${persona.role}, I'd say the biggest thing to prepare for is...`,
      `Here's what nobody tells you about this path: the first few months are the hardest, but it gets better.`,
      `If I could give one piece of advice: focus on building genuine connections. Everything else follows.`,
    ],
    challenge: [
      `The toughest part? Probably the uncertainty. You never know if you're making the right call until much later.`,
      `Real talk: there will be days you question everything. That's normal. What matters is what you do next.`,
      `Don't underestimate the emotional toll. Build a support system before you need one.`,
    ],
    encouragement: [
      `I've seen people in your exact situation succeed beyond their wildest dreams. You've got this.`,
      `The fact that you're even simulating this shows more self-awareness than most people have. Trust the process.`,
      `Every expert was once a beginner. Every success story started with a scary first step.`,
    ]
  };

  const msgLower = userMessage.toLowerCase();
  let category = 'greeting';

  if (msgLower.includes('advice') || msgLower.includes('tip') || msgLower.includes('should')) {
    category = 'advice';
  } else if (msgLower.includes('hard') || msgLower.includes('difficult') || msgLower.includes('challenge') || msgLower.includes('tough')) {
    category = 'challenge';
  } else if (msgLower.includes('scared') || msgLower.includes('worry') || msgLower.includes('afraid') || msgLower.includes('can i')) {
    category = 'encouragement';
  }

  const pool = responses[category];
  return pool[Math.floor(Math.random() * pool.length)];
}

// Quick Insight generator for small decisions
export function generateQuickInsight(decision) {
  const insights = {
    positive: [
      'This choice aligns with long-term growth patterns.',
      'Data suggests this direction has a positive compound effect.',
      'Similar decisions by others led to measurable improvement within 3 months.',
    ],
    neutral: [
      'This is a lateral move — neither risky nor transformative.',
      'The impact of this choice is highly dependent on execution.',
      'Consider your current energy level before committing.',
    ],
    negative: [
      'Caution: this path has a higher-than-average regret rate.',
      'Short-term comfort, but potential long-term stagnation.',
      'Consider the opportunity cost before proceeding.',
    ]
  };

  const words = decision.toLowerCase().split(' ');
  const positiveKeywords = ['learn', 'try', 'start', 'build', 'create', 'grow', 'invest', 'explore'];
  const negativeKeywords = ['quit', 'stop', 'avoid', 'skip', 'delay', 'ignore', 'settle'];

  let sentiment = 'neutral';
  if (words.some(w => positiveKeywords.includes(w))) sentiment = 'positive';
  if (words.some(w => negativeKeywords.includes(w))) sentiment = 'negative';

  const pool = insights[sentiment];
  return {
    insight: pool[Math.floor(Math.random() * pool.length)],
    sentiment,
    confidence: Math.floor(Math.random() * 20) + 70,
    factors: [
      'Personal alignment score',
      'Historical outcome data',
      'Opportunity cost analysis'
    ]
  };
}
