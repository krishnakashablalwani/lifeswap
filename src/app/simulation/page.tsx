'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/ui/Navbar';

interface Choice {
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

interface Scenario {
  id: string;
  title: string;
  description: string;
  characterState: {
    name: string;
    role: string;
    currentEmotion: string;
  };
  choices: Choice[];
}

export default function SimulationPage() {
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [loading, setLoading] = useState(true);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    fetchScenario('start');
  }, []);

  const fetchScenario = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/simulation/scenario/${id}`);
      const data = await res.json();
      setScenario(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChoice = async (choice: Choice) => {
    setHistory([...history, { scenario, choice }]);
    if (choice.nextScenarioId) {
      fetchScenario(choice.nextScenarioId);
    }
  };

  if (loading && !scenario) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl animate-pulse">Synchronizing Life Path...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30 overflow-hidden">
      <Navbar />
      
      {/* Background Blobs */}
      <div className="blob w-[500px] h-[500px] bg-purple-600/20 -top-40 -left-40 animate-pulse" />
      <div className="blob w-[600px] h-[600px] bg-blue-600/20 -bottom-40 -right-40 animate-pulse delay-700" />

      <div className="max-w-4xl mx-auto pt-36 px-6 relative z-10">
        <AnimatePresence mode="wait">
          {scenario && (
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Header */}
              <div className="glass-card p-8 rounded-3xl border border-white/10">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-sm uppercase tracking-widest text-purple-400 font-semibold mb-2">Current Scenario</h2>
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                      {scenario.title}
                    </h1>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-white/50 uppercase tracking-tighter">Character State</div>
                    <div className="text-sm font-medium text-blue-400">{scenario.characterState.currentEmotion}</div>
                  </div>
                </div>
                
                <p className="text-xl text-white/80 leading-relaxed italic">
                  "{scenario.description}"
                </p>
              </div>

              {/* Choices */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {scenario.choices.map((choice, idx) => (
                  <motion.button
                    key={choice.id}
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleChoice(choice)}
                    className="glass-card p-6 rounded-2xl border border-white/5 text-left transition-all hover:border-purple-500/50 group"
                  >
                    <div className="text-purple-400 text-xs font-bold mb-2 uppercase">Option {idx + 1}</div>
                    <div className="text-lg font-medium group-hover:text-purple-300 transition-colors">
                      {choice.text}
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Emotion Timeline Preview */}
              <div className="pt-8">
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(history.length / 5) * 100}%` }}
                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                  />
                </div>
                <div className="flex justify-between mt-2 text-[10px] uppercase tracking-widest text-white/30">
                  <span>Start</span>
                  <span>Timeline Progress</span>
                  <span>End</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
