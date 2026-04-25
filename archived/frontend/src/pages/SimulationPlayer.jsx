import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Pause, SkipForward, MessageCircle, BarChart3, Volume2, Maximize2 } from 'lucide-react';
import { scenarios } from '../lib/scenarios';
import { useSimulation } from '../hooks/useSimulation';
import ChoiceOverlay from '../components/Simulation/ChoiceOverlay';
import NarrativePanel from '../components/Simulation/NarrativePanel';
import AIPersonaChat from '../components/Simulation/AIPersonaChat';
import Button from '../components/UI/Button';

export default function SimulationPlayer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const scenario = scenarios.find(s => s.id === id);
  const simulation = useSimulation(scenario);
  const [showChat, setShowChat] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [textRevealed, setTextRevealed] = useState(false);

  useEffect(() => {
    if (scenario && !simulation.isPlaying) {
      simulation.startSimulation();
    }
  }, [scenario]);

  useEffect(() => {
    setTextRevealed(false);
    const timer = setTimeout(() => setTextRevealed(true), 1500);
    return () => clearTimeout(timer);
  }, [simulation.currentStep]);

  if (!scenario) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <h2 className="text-xl font-semibold tracking-tight mb-3">Scenario not found</h2>
          <Button variant="primary" onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  const currentScene = simulation.currentScene;

  return (
    <div className="min-h-screen bg-black relative overflow-hidden" onMouseMove={() => setShowControls(true)}>
      {/* Full-screen cinematic backdrop */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={simulation.currentStep}
            src={scenario.image}
            alt=""
            className="w-full h-full object-cover"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.35 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
        </AnimatePresence>
        {/* Layered gradients for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
        {/* Subtle vignette */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)' }} />
      </div>

      {/* Top bar — minimal */}
      <motion.div
        animate={{ opacity: showControls ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute top-0 left-0 right-0 z-30 p-5 flex items-center justify-between"
      >
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 glass-card !rounded-full px-4 py-2 hover:bg-white/[0.05] transition-all duration-300 cursor-pointer text-text-secondary hover:text-text-primary">
          <ArrowLeft size={14} />
          <span className="text-xs font-medium">Exit</span>
        </button>
        <span className="glass-card !rounded-full px-4 py-2 text-xs font-medium text-text-secondary">
          {scenario.title}
        </span>
        <div className="flex items-center gap-1.5">
          <button className="p-2 glass-card !rounded-full hover:bg-white/[0.05] cursor-pointer text-text-muted">
            <Volume2 size={14} />
          </button>
          <button className="p-2 glass-card !rounded-full hover:bg-white/[0.05] cursor-pointer text-text-muted">
            <Maximize2 size={14} />
          </button>
        </div>
      </motion.div>

      {/* Main content — CENTERED cinematic layout */}
      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center px-6 pb-28 pt-20">
        {currentScene && (
          <div className="max-w-2xl w-full text-center">
            {/* Day indicator */}
            <motion.div
              key={`day-${simulation.currentStep}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-primary/70">
                {currentScene.mood && `${currentScene.mood} · `}Day {currentScene.day}
              </span>
            </motion.div>

            {/* Narrative — centered cinematic */}
            <NarrativePanel scene={currentScene} revealed={textRevealed} />

            {/* Choice overlay — wide, semi-transparent, glowing */}
            <AnimatePresence>
              {textRevealed && currentScene.choices?.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                >
                  <ChoiceOverlay
                    choices={currentScene.choices}
                    onChoice={simulation.makeChoice}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* End state */}
            {simulation.isComplete && currentScene.choices?.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 flex gap-3 justify-center"
              >
                <Button variant="primary" icon={BarChart3} onClick={() => navigate(`/analysis?scenario=${scenario.id}`)}>
                  View Full Analysis
                </Button>
                <Button variant="secondary" onClick={() => simulation.startSimulation()}>
                  Replay
                </Button>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Bottom controls — sleek glassmorphism bar */}
      <motion.div
        animate={{ opacity: showControls ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 z-30"
      >
        {/* Progress bar — thin, elegant */}
        <div className="px-6 mb-2">
          <div className="w-full h-[3px] bg-white/[0.06] rounded-full overflow-hidden cursor-pointer group">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${simulation.progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="glass-strong mx-4 mb-4 rounded-2xl px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-lg hover:bg-white/[0.05] cursor-pointer text-text-secondary">
              {simulation.isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              onClick={() => {
                if (simulation.currentStep < simulation.totalSteps - 1) {
                  simulation.makeChoice(simulation.currentScene?.choices?.[0] || { impact: { happiness: 5, stress: 5 } });
                }
              }}
              className="p-1.5 rounded-lg hover:bg-white/[0.05] cursor-pointer text-text-muted"
            >
              <SkipForward size={16} />
            </button>
            <span className="text-[11px] text-text-dim ml-2 font-medium">
              {simulation.currentStep + 1} / {simulation.totalSteps}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowChat(!showChat)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 cursor-pointer ${showChat ? 'bg-accent-primary/15 text-accent-primary' : 'text-text-muted hover:text-text-secondary hover:bg-white/[0.03]'}`}
            >
              <MessageCircle size={13} />
              <span className="hidden sm:inline">AI Chat</span>
            </button>
            <button
              onClick={() => navigate(`/analysis?scenario=${scenario.id}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-text-muted hover:text-text-secondary hover:bg-white/[0.03] transition-all duration-300 cursor-pointer"
            >
              <BarChart3 size={13} />
              <span className="hidden sm:inline">Analysis</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* AI Chat sidebar */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-96 z-40"
          >
            <AIPersonaChat
              personas={scenario.aiPersonas}
              scenarioTitle={scenario.title}
              onClose={() => setShowChat(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
