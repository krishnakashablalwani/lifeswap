export interface Choice {
  id: string;
  text: string;
  outcome: string;
  emotionalImpact: {
    happiness: number;
    stress: number;
    fulfillment: number;
  };
  nextScenarioId?: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  characterState: {
    name: string;
    role: string;
    currentEmotion: string;
  };
  choices: Choice[];
  bgImage?: string;
}
