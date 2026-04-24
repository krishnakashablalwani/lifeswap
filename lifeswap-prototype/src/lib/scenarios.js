// Scenario data for LifeSwap simulations
export const scenarios = [
  {
    id: 'london-move',
    title: 'Moving to London',
    subtitle: 'Start fresh in one of the world\'s greatest cities',
    category: 'Relocation',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=400&fit=crop',
    rating: 4.8,
    duration: '15 min',
    difficulty: 'Medium',
    tags: ['Career', 'Lifestyle', 'Adventure'],
    color: '#3B82F6',
    narrative: [
      {
        day: 1,
        title: 'Day 1: Arrival at Heathrow',
        text: 'The plane touches down at Heathrow. Rain greets you — classic London. You drag your suitcase through the Underground, marveling at the history in every tunnel. Your Airbnb in Shoreditch is tiny but vibrant. The neighborhood buzzes with street art and coffee shops.',
        mood: 'Excited',
        choices: [
          { text: 'Explore the neighborhood immediately', next: 1, impact: { happiness: 8, stress: 3 } },
          { text: 'Rest and plan your week', next: 1, impact: { happiness: 5, stress: 1 } }
        ]
      },
      {
        day: 7,
        title: 'Week 1: The Job Hunt Begins',
        text: 'You\'ve polished your CV with British spelling. Three interviews lined up — a fintech startup in Canary Wharf, a creative agency in Soho, and a remote role for a US company. The Tube is crowded but efficient. You miss your car but love the energy.',
        mood: 'Determined',
        choices: [
          { text: 'Focus on the high-paying fintech role', next: 2, impact: { happiness: 6, stress: 7 } },
          { text: 'Go with the creative agency for passion', next: 2, impact: { happiness: 9, stress: 4 } },
          { text: 'Take the remote US job for stability', next: 2, impact: { happiness: 7, stress: 2 } }
        ]
      },
      {
        day: 30,
        title: 'Month 1: Finding Your Tribe',
        text: 'You\'ve joined a co-working space and met fascinating people from 12 different countries. Weekend brunches in Borough Market have become a ritual. The cost of living is brutal — a pint costs £7 — but the experiences feel priceless. You video call home. Mom worries. Dad\'s proud.',
        mood: 'Content',
        choices: [
          { text: 'Invest in building deeper friendships', next: 3, impact: { happiness: 9, stress: 3 } },
          { text: 'Focus on saving money aggressively', next: 3, impact: { happiness: 5, stress: 6 } }
        ]
      },
      {
        day: 90,
        title: 'Month 3: The Reality Check',
        text: 'The honeymoon phase fades. Grey skies for 14 consecutive days test your resolve. Your flat has mold. The NHS waitlist is 3 months for a dentist appointment. But then — a spontaneous trip to Edinburgh with new friends reminds you why you came. Life is a tradeoff.',
        mood: 'Reflective',
        choices: [
          { text: 'Commit to staying for at least a year', next: 4, impact: { happiness: 7, stress: 5 } },
          { text: 'Start exploring other European cities', next: 4, impact: { happiness: 8, stress: 4 } }
        ]
      },
      {
        day: 365,
        title: 'Year 1: The Transformation',
        text: 'You look back at who you were a year ago and barely recognize them. You\'ve grown in resilience, cultural awareness, and independence. Your career has evolved in ways you never expected. London didn\'t just change your address — it changed your identity.',
        mood: 'Transformed',
        choices: []
      }
    ],
    emotionData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      happiness: [85, 75, 65, 60, 70, 75, 80, 85, 78, 82, 88, 90],
      stress: [40, 55, 65, 70, 55, 45, 35, 30, 40, 35, 25, 20]
    },
    expectations: {
      salary: { expected: '£65,000', reality: '£52,000', verdict: 'Below' },
      socialLife: { expected: 'Easy to make friends', reality: 'Takes 3-6 months', verdict: 'Realistic' },
      costOfLiving: { expected: 'Manageable', reality: '45% of income on rent', verdict: 'Harsh' },
      careerGrowth: { expected: 'Rapid advancement', reality: 'Lateral growth, massive network', verdict: 'Different' },
      happiness: { expected: 'Constant excitement', reality: 'Waves of highs and lows', verdict: 'Nuanced' }
    },
    successProbability: 72,
    riskFactors: ['High cost of living', 'Culture shock', 'Weather depression', 'Visa complications'],
    strengths: ['World-class networking', 'Cultural richness', 'Career diversity', 'Travel hub'],
    aiPersonas: [
      { name: 'Sarah Chen', role: 'Your future flatmate', avatar: '👩‍💻', personality: 'Friendly, direct, loves pub quizzes' },
      { name: 'James Wright', role: 'Your manager at the agency', avatar: '👨‍💼', personality: 'Demanding but fair, values creativity' }
    ]
  },
  {
    id: 'ai-research',
    title: 'Switching to AI Research',
    subtitle: 'Dive into the frontier of artificial intelligence',
    category: 'Career',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    rating: 4.6,
    duration: '20 min',
    difficulty: 'Hard',
    tags: ['Tech', 'Education', 'Innovation'],
    color: '#8B5CF6',
    narrative: [
      {
        day: 1,
        title: 'Day 1: The Decision',
        text: 'You submit your resignation letter. Your boss looks confused. "You\'re leaving a six-figure salary to go back to school?" You nod. The AI revolution isn\'t waiting, and neither are you. Your acceptance letter from Stanford sits on your desk like a golden ticket.',
        mood: 'Brave',
        choices: [
          { text: 'Burn bridges and go all in', next: 1, impact: { happiness: 7, stress: 8 } },
          { text: 'Negotiate a leave of absence as backup', next: 1, impact: { happiness: 6, stress: 4 } }
        ]
      },
      {
        day: 30,
        title: 'Month 1: Imposter Syndrome',
        text: 'Your classmates published papers at 19. You\'re 28 and struggling with linear algebra proofs. The workload is crushing. But in a late-night lab session, you spot a pattern in the data that no one else sees. Your professor raises an eyebrow: "Interesting. Explore this."',
        mood: 'Overwhelmed',
        choices: [
          { text: 'Double down on the research lead', next: 2, impact: { happiness: 8, stress: 9 } },
          { text: 'Balance studies with mental health', next: 2, impact: { happiness: 7, stress: 5 } }
        ]
      },
      {
        day: 180,
        title: 'Month 6: First Breakthrough',
        text: 'Your paper on "Emergent Reasoning in Language Models" gets accepted at NeurIPS. The academic world notices. Google DeepMind reaches out for a summer internship. Your bank account is depleted, but your intellectual capital has never been richer.',
        mood: 'Euphoric',
        choices: [
          { text: 'Accept the DeepMind internship', next: 3, impact: { happiness: 9, stress: 6 } },
          { text: 'Stay in academia and go deeper', next: 3, impact: { happiness: 7, stress: 7 } }
        ]
      },
      {
        day: 365,
        title: 'Year 1: A New Identity',
        text: 'You\'re now "the AI person" at every dinner party. The field moves at lightspeed — what you learned in January is outdated by June. But you\'re surfing the wave, not drowning in it. The question isn\'t whether AI will change the world. It\'s whether you\'ll be one of those shaping how.',
        mood: 'Empowered',
        choices: []
      }
    ],
    emotionData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      happiness: [70, 55, 50, 60, 65, 80, 85, 75, 80, 85, 88, 92],
      stress: [50, 75, 80, 70, 65, 55, 45, 50, 45, 40, 35, 30]
    },
    expectations: {
      salary: { expected: 'Sacrifice now, earn later', reality: 'Stipend barely covers rent', verdict: 'Harsh' },
      difficulty: { expected: 'Challenging but doable', reality: 'Existential crisis weekly', verdict: 'Brutal' },
      jobMarket: { expected: 'Guaranteed top offers', reality: 'Competitive but favorable', verdict: 'Realistic' },
      fulfillment: { expected: 'Cutting-edge discovery', reality: 'Lots of grunt work + moments of genius', verdict: 'Mixed' },
      socialLife: { expected: 'Meet brilliant minds', reality: 'Isolation + deep nerd bonds', verdict: 'Nuanced' }
    },
    successProbability: 68,
    riskFactors: ['Financial pressure', 'Imposter syndrome', 'Industry moving faster than academia', 'Burnout'],
    strengths: ['Massive demand for AI talent', 'Intellectual growth', 'Global impact potential', 'Network of brilliant minds'],
    aiPersonas: [
      { name: 'Dr. Priya Sharma', role: 'Your research advisor', avatar: '👩‍🔬', personality: 'Brilliant, intimidating, secretly supportive' },
      { name: 'Mike Torres', role: 'Your lab partner', avatar: '🧑‍💻', personality: 'Collaborative, coffee-addicted, witty' }
    ]
  },
  {
    id: 'startup-founder',
    title: 'Starting a Startup',
    subtitle: 'Build something from zero to one',
    category: 'Entrepreneurship',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop',
    rating: 4.9,
    duration: '25 min',
    difficulty: 'Expert',
    tags: ['Business', 'Risk', 'Leadership'],
    color: '#E50914',
    narrative: [
      {
        day: 1,
        title: 'Day 1: The Garage',
        text: 'A whiteboard, two laptops, and an unreasonable amount of caffeine. You and your co-founder have quit your jobs. The idea: an AI platform that writes personalized bedtime stories for kids. Silly? Maybe. But the TAM is $12B and you have a prototype that makes children laugh.',
        mood: 'Fearless',
        choices: [
          { text: 'Bootstrap with savings', next: 1, impact: { happiness: 7, stress: 6 } },
          { text: 'Apply to Y Combinator immediately', next: 1, impact: { happiness: 8, stress: 8 } }
        ]
      },
      {
        day: 60,
        title: 'Month 2: First Users',
        text: '47 parents signed up for the beta. Three of them are paying $9.99/month. Your co-founder wants to pivot to B2B. You believe in the consumer play. The first real fight happens at 2 AM over cold pizza. Startups are relationships on hard mode.',
        mood: 'Conflicted',
        choices: [
          { text: 'Stand firm on your vision', next: 2, impact: { happiness: 6, stress: 8 } },
          { text: 'Compromise and test both paths', next: 2, impact: { happiness: 7, stress: 6 } }
        ]
      },
      {
        day: 180,
        title: 'Month 6: The Pitch',
        text: 'Demo Day. 200 investors. 3 minutes. Your voice shakes for the first 10 seconds, then something clicks. You show the demo — a child\'s face lighting up as the AI weaves her name into a dragon adventure. The room leans in. Two term sheets land in your inbox by midnight.',
        mood: 'Triumphant',
        choices: [
          { text: 'Take the bigger check with more dilution', next: 3, impact: { happiness: 7, stress: 5 } },
          { text: 'Take the smaller check from a strategic investor', next: 3, impact: { happiness: 8, stress: 7 } }
        ]
      },
      {
        day: 365,
        title: 'Year 1: The Rollercoaster',
        text: '10,000 users. $2M ARR. 8 employees and a real office. But also: a lawsuit threat from a competitor, a key engineer quitting, and three weeks where you couldn\'t sleep. The startup didn\'t make you rich yet — but it made you someone you never knew you could be.',
        mood: 'Resilient',
        choices: []
      }
    ],
    emotionData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      happiness: [80, 65, 55, 60, 70, 85, 75, 60, 70, 80, 85, 90],
      stress: [45, 70, 80, 85, 70, 50, 65, 80, 70, 55, 45, 40]
    },
    expectations: {
      funding: { expected: 'Easy if idea is good', reality: '98% rejection rate', verdict: 'Brutal' },
      workLifeBalance: { expected: 'Flexible schedule', reality: 'Always on, never off', verdict: 'Harsh' },
      teamBuilding: { expected: 'Hire the best', reality: 'Convince people to take a risk on you', verdict: 'Hard' },
      revenue: { expected: 'Hockey stick growth', reality: 'Slow grind then sudden spikes', verdict: 'Realistic' },
      personalGrowth: { expected: 'Learn business', reality: 'Learn everything about yourself', verdict: 'Profound' }
    },
    successProbability: 35,
    riskFactors: ['90% startup failure rate', 'Co-founder conflicts', 'Runway pressure', 'Market timing'],
    strengths: ['Unlimited upside potential', 'Total creative control', 'Rapid personal growth', 'Building your legacy'],
    aiPersonas: [
      { name: 'Alex Rivera', role: 'Your co-founder', avatar: '🧑‍🚀', personality: 'Visionary, impatient, loyal' },
      { name: 'Linda Park', role: 'Your lead investor', avatar: '👩‍💰', personality: 'Sharp, no-nonsense, well-connected' }
    ]
  },
  {
    id: 'digital-nomad',
    title: 'Digital Nomad in Bali',
    subtitle: 'Work from paradise, discover yourself',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop',
    rating: 4.7,
    duration: '18 min',
    difficulty: 'Medium',
    tags: ['Travel', 'Freedom', 'Remote Work'],
    color: '#10B981',
    narrative: [
      {
        day: 1,
        title: 'Day 1: Touchdown in Ubud',
        text: 'The humidity hits you like a wall. Rice terraces stretch to the horizon. Your villa costs $400/month — less than your parking spot back home. A monkey steals your banana at the co-working space. You\'re already in love.',
        mood: 'Ecstatic',
        choices: [
          { text: 'Dive into the digital nomad community', next: 1, impact: { happiness: 9, stress: 2 } },
          { text: 'Take a week to decompress solo', next: 1, impact: { happiness: 7, stress: 1 } }
        ]
      },
      {
        day: 30,
        title: 'Month 1: Paradise Has Bugs',
        text: 'The wifi drops during a client call. Again. A gecko falls on your laptop. Your stomach hasn\'t been the same since that street food adventure. But watching the sunset from a rice terrace while sipping coconut water... no office view compares.',
        mood: 'Adapting',
        choices: [
          { text: 'Invest in a reliable co-working setup', next: 2, impact: { happiness: 7, stress: 3 } },
          { text: 'Embrace the chaos, it\'s part of the charm', next: 2, impact: { happiness: 8, stress: 5 } }
        ]
      },
      {
        day: 180,
        title: 'Month 6: The Depth',
        text: 'You\'ve learned to surf, meditate, and negotiate in Bahasa. Your freelance income has grown 30% because you\'re happier and more creative. But a nagging thought: are you running from something or toward something? A deep conversation with a fellow nomad cracks something open.',
        mood: 'Introspective',
        choices: [
          { text: 'Commit to the nomad life long-term', next: 3, impact: { happiness: 8, stress: 3 } },
          { text: 'Plan a return with a new perspective', next: 3, impact: { happiness: 7, stress: 4 } }
        ]
      },
      {
        day: 365,
        title: 'Year 1: Redefined',
        text: 'You\'ve lived in 4 countries, made friends from 20+ nationalities, and your definition of "success" has completely changed. Money isn\'t less important — but it\'s no longer the scorecard. You\'ve traded a 401k for a passport full of stamps and a heart full of stories.',
        mood: 'Free',
        choices: []
      }
    ],
    emotionData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      happiness: [90, 85, 80, 75, 78, 82, 88, 85, 80, 83, 87, 92],
      stress: [20, 25, 35, 40, 35, 30, 20, 25, 30, 25, 20, 15]
    },
    expectations: {
      cost: { expected: 'Super cheap', reality: 'Cheap but lifestyle inflation creeps', verdict: 'Mostly True' },
      productivity: { expected: 'More creative', reality: 'Depends on discipline', verdict: 'Mixed' },
      loneliness: { expected: 'Always surrounded by people', reality: 'Deep connection is rare', verdict: 'Nuanced' },
      health: { expected: 'Yoga and smoothies', reality: 'Bali belly + dengue risk', verdict: 'Harsh' },
      career: { expected: 'Location independent', reality: 'Timezone juggling is real', verdict: 'Challenging' }
    },
    successProbability: 78,
    riskFactors: ['Visa instability', 'Healthcare access', 'Loneliness beneath the surface', 'Tax complications'],
    strengths: ['Low cost of living', 'Creative inspiration', 'Global perspective', 'Personal freedom'],
    aiPersonas: [
      { name: 'Kai Jensen', role: 'Fellow nomad & surf buddy', avatar: '🏄', personality: 'Carefree, philosophical, spontaneous' },
      { name: 'Wayan Surya', role: 'Your Balinese landlord', avatar: '🌺', personality: 'Warm, wise, always offering temple ceremonies' }
    ]
  },
  {
    id: 'med-school',
    title: 'Going to Medical School',
    subtitle: 'The long road to saving lives',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&h=400&fit=crop',
    rating: 4.5,
    duration: '22 min',
    difficulty: 'Expert',
    tags: ['Healthcare', 'Sacrifice', 'Purpose'],
    color: '#EC4899',
    narrative: [
      { day: 1, title: 'Day 1: White Coat Ceremony', text: 'The white coat feels heavier than expected — not in weight, but in meaning. 230 students. 4 years of med school. 3-7 years of residency. The path is marathon, not a sprint. Your parents cry in the audience.', mood: 'Honored', choices: [{ text: 'Embrace the pressure', next: 1, impact: { happiness: 7, stress: 7 } }, { text: 'Set boundaries early', next: 1, impact: { happiness: 6, stress: 5 } }] },
      { day: 180, title: 'Month 6: Anatomy of Exhaustion', text: 'You\'ve memorized 206 bones, 650+ muscles, and survived your first cadaver lab. Sleep is a luxury. Coffee is a food group. But when you finally understand how the heart works — truly understand it — you feel a purpose that transcends exhaustion.', mood: 'Driven', choices: [] }
    ],
    emotionData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      happiness: [75, 60, 50, 45, 55, 60, 65, 55, 50, 60, 70, 75],
      stress: [50, 70, 85, 90, 80, 75, 65, 75, 80, 70, 60, 55]
    },
    successProbability: 82,
    riskFactors: ['$200K+ debt', 'Burnout', 'Delayed personal life', 'Mental health strain'],
    strengths: ['Noble profession', 'Job security', 'High earning potential', 'Saving lives'],
    expectations: {},
    aiPersonas: []
  },
  {
    id: 'creative-pivot',
    title: 'Becoming a Full-Time Artist',
    subtitle: 'Trade stability for creative freedom',
    category: 'Creative',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop',
    rating: 4.4,
    duration: '16 min',
    difficulty: 'Hard',
    tags: ['Art', 'Passion', 'Risk'],
    color: '#F59E0B',
    narrative: [
      { day: 1, title: 'Day 1: The Leap', text: 'Your resignation email sits in drafts. One click. You press send. The corporate world dissolves. Your studio apartment becomes your studio. First commission: $150 for a portrait. It\'s not much, but it\'s yours.', mood: 'Liberated', choices: [{ text: 'Go all-in on personal brand', next: 1, impact: { happiness: 8, stress: 6 } }, { text: 'Take freelance gigs for safety', next: 1, impact: { happiness: 6, stress: 4 } }] },
      { day: 180, title: 'Month 6: First Gallery Show', text: 'A small gallery in the arts district gives you a wall. 12 pieces. Opening night: 80 people show up. You sell 3 paintings. The validation isn\'t in the money — it\'s in the stranger who stares at your work for 10 minutes and says, "I feel seen."', mood: 'Validated', choices: [] }
    ],
    emotionData: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      happiness: [80, 70, 60, 65, 75, 85, 80, 75, 78, 82, 88, 90],
      stress: [35, 50, 65, 60, 45, 30, 40, 50, 45, 35, 25, 20]
    },
    successProbability: 45,
    riskFactors: ['Financial instability', 'Inconsistent income', 'Self-doubt', 'Market saturation'],
    strengths: ['Creative fulfillment', 'Flexible schedule', 'Personal expression', 'Growing digital art market'],
    expectations: {},
    aiPersonas: []
  }
];

export const categories = ['All', 'Relocation', 'Career', 'Entrepreneurship', 'Lifestyle', 'Education', 'Creative'];

export const communityInsights = [
  {
    id: 1,
    author: 'Maya Rodriguez',
    avatar: '👩‍🎨',
    title: 'I actually moved to London — here\'s what LifeSwap got right',
    content: 'The simulation predicted I\'d struggle with the cost of living and weather. 100% accurate. But it underestimated how much I\'d love the pub culture. The social prediction was spot-on: it took exactly 4 months to find my tribe.',
    scenario: 'Moving to London',
    upvotes: 234,
    timeAgo: '2 days ago',
    verified: true
  },
  {
    id: 2,
    author: 'David Kim',
    avatar: '👨‍💻',
    title: 'Switched to AI research at 32 — the simulation prepared me',
    content: 'The imposter syndrome prediction was hauntingly accurate. What the sim couldn\'t capture was the moment my first paper got accepted. That feeling transcended anything predicted. Still, the emotion timeline was about 80% accurate.',
    scenario: 'Switching to AI Research',
    upvotes: 189,
    timeAgo: '5 days ago',
    verified: true
  },
  {
    id: 3,
    author: 'Sarah Thompson',
    avatar: '🧑‍🚀',
    title: 'My startup failed, but the simulation saved me from worse',
    content: 'LifeSwap showed me a 35% success probability. I went anyway. The startup failed after 18 months. But because the simulation prepared me for co-founder conflicts, I navigated them better. We\'re still friends. That\'s the real success.',
    scenario: 'Starting a Startup',
    upvotes: 312,
    timeAgo: '1 week ago',
    verified: true
  },
  {
    id: 4,
    author: 'Raj Patel',
    avatar: '🏄',
    title: 'Bali nomad life: 6 months in, the sim was eerily accurate',
    content: 'The visa complications, the Bali belly, the wifi struggles — all predicted. But the simulation also predicted I\'d find clarity, and it was right. I\'m now building a remote team from Canggu and haven\'t looked back.',
    scenario: 'Digital Nomad in Bali',
    upvotes: 156,
    timeAgo: '3 days ago',
    verified: false
  }
];
