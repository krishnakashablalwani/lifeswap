import { Request, Response } from 'express';
import { Scenario } from '../models/Scenario';

const scenarios: Scenario[] = [
  {
    id: 'start',
    title: 'The Great Resignation',
    description: 'You are standing in front of your high-rise office building. The letter of resignation is in your pocket. You have a stable corporate life, but your dream has always been to open a small bakery in the countryside.',
    characterState: {
      name: 'Alex',
      role: 'Corporate Strategist',
      currentEmotion: 'Anxious but Determined'
    },
    choices: [
      {
        id: 'c1',
        text: 'Hand in the resignation and leave immediately.',
        outcome: 'You feel an immediate weight lift off your shoulders, but the uncertainty of the future begins to creep in.',
        emotionalImpact: { happiness: 20, stress: 10, fulfillment: 15 },
        nextScenarioId: 'countryside-move'
      },
      {
        id: 'c2',
        text: 'Wait another month to save more money.',
        outcome: 'You play it safe, but the daily grind starts to feel even more suffocating.',
        emotionalImpact: { happiness: -10, stress: 15, fulfillment: -5 },
        nextScenarioId: 'burnout-risk'
      }
    ]
  },
  {
    id: 'countryside-move',
    title: 'New Beginnings',
    description: 'You arrive at the small village of Elmswood. The air is fresh, and the pace is slow. You found a charming old cottage that needs work.',
    characterState: {
      name: 'Alex',
      role: 'Aspiring Baker',
      currentEmotion: 'Hopeful'
    },
    choices: [
      {
        id: 'c3',
        text: 'Start renovating the bakery area first.',
        outcome: 'The locals start noticing the activity and offer help. You feel a sense of community.',
        emotionalImpact: { happiness: 15, stress: 5, fulfillment: 20 },
        nextScenarioId: 'grand-opening'
      },
      {
        id: 'c4',
        text: 'Focus on settling into your home first.',
        outcome: 'You enjoy the peace, but you start worrying about your dwindling savings.',
        emotionalImpact: { happiness: 10, stress: 10, fulfillment: 5 },
        nextScenarioId: 'financial-pressure'
      }
    ]
  }
];

import { synchronizePersona } from '../utils/aiSync';

export const getScenario = (req: Request, res: Response) => {
  const { id } = req.params;
  const scenario = scenarios.find(s => s.id === id) || scenarios[0];
  res.json(scenario);
};

export const submitChoice = (req: Request, res: Response) => {
  const { scenarioId, choiceId } = req.body;
  // In a real app, we would update the user state here
  const scenario = scenarios.find(s => s.id === scenarioId);
  const choice = scenario?.choices.find(c => c.id === choiceId);
  
  if (!choice) {
    return res.status(404).json({ message: 'Choice not found' });
  }

  res.json({
    choice,
    nextScenarioId: choice.nextScenarioId
  });
};

export const syncPersona = async (req: Request, res: Response) => {
  const { history } = req.body;
  const result = await synchronizePersona(history);
  res.json(result);
};
