'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/ui/Navbar';
import { Heart, Coins, Smile, Play, ArrowRight, Save } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { createClient } from '@/lib/supabase';

interface Turn {
  situation: string;
  choices: string[];
  health: number;
  wealth: number;
  happiness: number;
}

export default function PlayPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#030303] flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent-primary"></div></div>}>
      <PlayContent />
    </Suspense>
  );
}

function PlayContent() {
  const { user } = useAuth();
  const supabase = createClient();
  const searchParams = useSearchParams();
  
  const [scenario, setScenario] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [simulationId, setSimulationId] = useState<string | null>(null);
  const [choicesMade, setChoicesMade] = useState<string[]>([]);
  const [history, setHistory] = useState<Turn[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const currentTurn = history[history.length - 1];

  const saveSimulation = async (updatedHistory: Turn[], updatedChoices: string[], final = false) => {
    if (!user) return;

    const lastTurn = updatedHistory[updatedHistory.length - 1];
    const completed = final || lastTurn.health <= 0 || updatedHistory.length >= 10;

    const { data, error } = await supabase
      .from('saved_simulations')
      .upsert({
        id: simulationId || undefined,
        user_id: user.id,
        scenario: scenario,
        final_health: lastTurn.health,
        final_wealth: lastTurn.wealth,
        final_happiness: lastTurn.happiness,
        turns_played: updatedHistory.length,
        history: updatedHistory,
        played_at: new Date().toISOString()
      })
      .select()
      .single();

    if (data && !simulationId) {
      setSimulationId(data.id);
    }
    
    if (completed) {
      setIsCompleted(true);
      setShowSummary(true);
    }
    
    if (error) console.error('Error saving simulation:', error);
  };

  const startSimulation = async () => {
    if (!scenario.trim()) return;
    setLoading(true);
    setHasStarted(true);
    setIsCompleted(false);
    setShowSummary(false);
    setHistory([]);
    setChoicesMade([]);

    try {
      const res = await fetch('http://localhost:5000/api/play', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario, history: [], choice: '' })
      });
      const data = await res.json();
      if (data.situation) {
        setHistory([data]);
        if (user) saveSimulation([data], []);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const makeChoice = async (choice: string) => {
    if (isCompleted || loading) return;
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/play', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario, history, choice })
      });
      const data = await res.json();
      if (data.situation) {
        const newHistory = [...history, data];
        const newChoices = [...choicesMade, choice];
        setHistory(newHistory);
        setChoicesMade(newChoices);
        
        const isFinal = data.health <= 0 || newHistory.length >= 10;
        if (user) saveSimulation(newHistory, newChoices, isFinal);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const generateSparkline = (data: number[]) => {
    if (data.length < 2) return null;
    const width = 300;
    const height = 100;
    const max = 100;
    const min = 0;
    
    const points = data.map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((val - min) / (max - min)) * height;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg width={width} height={height} className="overflow-visible">
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4A67C1" />
            <stop offset="50%" stopColor="#5ED3AC" />
            <stop offset="100%" stopColor="#F2D051" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
        {data.map((val, i) => (
          <circle 
            key={i} 
            cx={(i / (data.length - 1)) * width} 
            cy={height - ((val - min) / (max - min)) * height} 
            r="4" 
            fill={i === data.length - 1 ? "#F2D051" : "#4A67C1"} 
          />
        ))}
      </svg>
    );
  };

  useEffect(() => {
    const s = searchParams.get('scenario');
    if (s && !hasStarted && !loading) {
      setScenario(s);
    }
  }, [searchParams]);

  useEffect(() => {
    const s = searchParams.get('scenario');
    if (scenario && s === scenario && !hasStarted && !loading) {
      startSimulation();
    }
  }, [scenario]);

  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-hidden relative">
      <Navbar />
      <div className="bg-mesh" />

      <div className="max-w-4xl mx-auto pt-36 px-6 relative z-10 pb-20">
        {!hasStarted ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-10 text-center mt-20"
          >
            <h1 className="text-4xl font-black mb-6">Simulation Engine</h1>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              Enter a starting scenario. The AI will generate a dynamic text adventure based on your decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input 
                type="text"
                value={scenario}
                onChange={(e) => setScenario(e.target.value)}
                className="flex-1 bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-accent-primary"
                placeholder="E.g. Move to a new city..."
              />
              <button 
                onClick={startSimulation}
                disabled={loading}
                className="btn-accent-glow flex items-center justify-center gap-2 py-4 px-8"
              >
                {loading ? 'Initializing...' : <><Play className="w-5 h-5 fill-black" /> Start</>}
              </button>
            </div>
          </motion.div>
        ) : showSummary ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-10 mt-10"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black mb-2">Simulation Complete</h2>
              <p className="text-gray-400">"{scenario}"</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="glass-card p-6 border-accent-tertiary/20">
                <h3 className="text-sm font-bold uppercase tracking-widest text-accent-tertiary mb-6 flex items-center gap-2">
                  <Smile className="w-4 h-4" /> Emotion Timeline
                </h3>
                <div className="flex justify-center items-center py-4 bg-black/30 rounded-xl">
                  {generateSparkline(history.map(h => h.happiness))}
                </div>
                <div className="flex justify-between mt-4 text-[10px] text-gray-500 uppercase font-bold">
                  <span>Start</span>
                  <span>Turn {history.length}</span>
                </div>
              </div>

              <div className="glass-card p-6 border-accent-primary/20">
                <h3 className="text-sm font-bold uppercase tracking-widest text-accent-primary mb-6 flex items-center gap-2">
                  <Heart className="w-4 h-4" /> Final Status
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Health', value: currentTurn?.health || 0, color: '#ef4444' },
                    { label: 'Wealth', value: currentTurn?.wealth || 0, color: '#facc15' },
                    { label: 'Happiness', value: currentTurn?.happiness || 0, color: '#3b82f6' }
                  ].map(stat => (
                    <div key={stat.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-400">{stat.label}</span>
                        <span className="font-bold">{stat.value}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full" 
                          style={{ width: `${stat.value}%`, backgroundColor: stat.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => { setHasStarted(false); setShowSummary(false); }}
                className="btn-accent-glow px-8 py-4"
              >
                New Simulation
              </button>
              <button className="btn-glass px-8 py-4 flex items-center gap-2">
                <Save className="w-5 h-5" /> Save to Profile
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="text-sm font-semibold text-gray-400 truncate max-w-xs">{scenario}</div>
              <div className="flex gap-6">
                <div className="flex items-center gap-2 text-red-400 font-bold">
                  <Heart className="w-5 h-5 fill-red-400/20" /> {currentTurn?.health || 100}
                </div>
                <div className="flex items-center gap-2 text-yellow-400 font-bold">
                  <Coins className="w-5 h-5 fill-yellow-400/20" /> {currentTurn?.wealth || 50}
                </div>
                <div className="flex items-center gap-2 text-blue-400 font-bold">
                  <Smile className="w-5 h-5 fill-blue-400/20" /> {currentTurn?.happiness || 75}
                </div>
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              {history.map((turn, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`glass-panel p-8 ${idx !== history.length - 1 ? 'opacity-50 grayscale hover:grayscale-0 transition-all' : ''}`}
                >
                  <p className="text-xl leading-relaxed mb-8">{turn.situation}</p>
                  
                  {idx === history.length - 1 && !loading && !isCompleted && (
                    <div className="grid grid-cols-1 gap-4">
                      {turn.choices.map((c, i) => (
                        <button 
                          key={i}
                          onClick={() => makeChoice(c)}
                          className="text-left px-6 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-accent-primary/20 hover:border-accent-primary/50 transition-all flex items-center justify-between group"
                        >
                          <span className="font-medium">{c}</span>
                          <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-accent-primary transition-colors" />
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
            
            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-8 flex items-center justify-center py-20"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent-primary"></div>
                  <div className="text-gray-400 font-medium">Calculating outcomes...</div>
                </div>
              </motion.div>
            )}

            {isCompleted && !loading && !showSummary && (
              <button 
                onClick={() => setShowSummary(true)}
                className="btn-accent-glow w-full py-4 text-xl mt-4"
              >
                View Final Analysis
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
