import { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, AlertTriangle, CheckCircle, Shield, Zap, ChevronDown } from 'lucide-react';
import { scenarios } from '../lib/scenarios';
import { generateMultiDimensionalFeedback } from '../lib/simulationEngine';
import EmotionTimeline from '../components/Analysis/EmotionTimeline';
import RealityCheck from '../components/Analysis/RealityCheck';
import RiskGauge from '../components/Analysis/RiskGauge';
import RegretCalculator from '../components/Analysis/RegretCalculator';

export default function AnalysisPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const scenarioId = searchParams.get('scenario') || scenarios[0].id;
  const [selectedScenario, setSelectedScenario] = useState(scenarioId);
  const [showSetbacks, setShowSetbacks] = useState(false);
  const [showStrengths, setShowStrengths] = useState(false);

  const scenario = scenarios.find(s => s.id === selectedScenario) || scenarios[0];
  const feedback = useMemo(() => generateMultiDimensionalFeedback(scenario, []), [scenario]);

  const moodColor = feedback.overallMood === 'Positive' ? 'text-accent-green' : feedback.overallMood === 'Mixed' ? 'text-accent-amber' : 'text-accent-red';
  const stressColor = feedback.stressLevel === 'Manageable' ? 'text-accent-green' : feedback.stressLevel === 'Moderate' ? 'text-accent-amber' : 'text-accent-red';
  const riskColor = feedback.riskLevel === 'Low' ? 'text-accent-green' : feedback.riskLevel === 'Medium' ? 'text-accent-amber' : 'text-accent-red';

  return (
    <div className="min-h-screen pt-20 pb-20 px-8 page-enter">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate('/dashboard')} className="p-2 rounded-xl hover:bg-white/[0.03] cursor-pointer text-text-muted hover:text-text-secondary transition-colors">
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Decision Analysis</h1>
            <p className="text-text-dim text-xs mt-0.5">AI-powered insights for your simulation</p>
          </div>
        </div>

        {/* Scenario tabs */}
        <div className="flex gap-1.5 mb-8 overflow-x-auto no-scrollbar pb-2">
          {scenarios.map(s => (
            <button
              key={s.id}
              onClick={() => setSelectedScenario(s.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 cursor-pointer ${selectedScenario === s.id ? 'bg-white/[0.08] text-text-primary' : 'text-text-dim hover:text-text-secondary hover:bg-white/[0.02]'}`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* === BENTO GRID LAYOUT === */}

        {/* Row 1: Three big metric cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bento-box p-6">
            <p className="text-[11px] text-text-dim font-medium uppercase tracking-wider mb-3">Success Rate</p>
            <p className="text-4xl font-bold tracking-tight">{feedback.successProbability}<span className="text-lg text-text-dim">%</span></p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="bento-box p-6">
            <p className="text-[11px] text-text-dim font-medium uppercase tracking-wider mb-3">Risk Level</p>
            <p className={`text-4xl font-bold tracking-tight ${riskColor}`}>{feedback.riskLevel}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="bento-box p-6">
            <p className="text-[11px] text-text-dim font-medium uppercase tracking-wider mb-3">Overall Mood</p>
            <p className={`text-4xl font-bold tracking-tight ${moodColor}`}>{feedback.overallMood}</p>
          </motion.div>
        </div>

        {/* Row 2: Large Emotion Timeline + Risk Gauge */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-3">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 bento-box p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold tracking-tight">Emotion Timeline</h3>
                <p className="text-text-dim text-[11px] mt-0.5">Happiness vs. stress over 12 months</p>
              </div>
            </div>
            <EmotionTimeline data={feedback.emotionTimeline} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bento-box p-6 flex flex-col"
          >
            <h3 className="text-sm font-semibold tracking-tight mb-1">Risk Assessment</h3>
            <p className="text-text-dim text-[11px] mb-4">Success probability</p>
            <div className="flex-1 flex items-center justify-center">
              <RiskGauge probability={feedback.successProbability} />
            </div>
            <div className="mt-4 space-y-1.5">
              {scenario.riskFactors?.slice(0, 4).map((risk, i) => (
                <div key={i} className="flex items-center gap-2 text-[11px] text-text-muted">
                  <AlertTriangle size={10} className="text-accent-amber/60 shrink-0" />
                  <span>{risk}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Row 3: Expectation vs Reality */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-3"
        >
          <RealityCheck expectations={scenario.expectations} />
        </motion.div>

        {/* Row 4: AI Recommendation + Regret Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bento-box p-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 flex items-center justify-center shrink-0">
                <Shield size={16} className="text-accent-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-tight mb-1">AI Recommendation</h3>
                <p className="text-text-muted text-xs leading-relaxed">{feedback.recommendation}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] text-text-dim">Key Insight:</span>
                  <span className="text-[10px] text-accent-primary/80 font-medium">{feedback.keyInsight}</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <RegretCalculator scenario={scenario} probability={feedback.successProbability} />
          </motion.div>
        </div>

        {/* Row 5: Accordions — hidden by default to reduce mess */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Setbacks accordion */}
          <div className="bento-box overflow-hidden">
            <button
              onClick={() => setShowSetbacks(!showSetbacks)}
              className="w-full px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-white/[0.01] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Zap size={14} className="text-accent-amber" />
                <span className="text-sm font-medium">Realistic Setbacks</span>
                <span className="text-[10px] text-text-dim bg-white/[0.03] px-1.5 py-0.5 rounded">{feedback.setbacks.length}</span>
              </div>
              <ChevronDown size={14} className={`text-text-dim transition-transform duration-300 ${showSetbacks ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {showSetbacks && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-white/[0.04]"
                >
                  <div className="p-5 space-y-2.5">
                    {feedback.setbacks.map((setback, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02]">
                        <AlertTriangle size={12} className="text-accent-amber/50 shrink-0 mt-0.5" />
                        <p className="text-xs text-text-muted leading-relaxed">{setback}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Strengths accordion */}
          <div className="bento-box overflow-hidden">
            <button
              onClick={() => setShowStrengths(!showStrengths)}
              className="w-full px-6 py-4 flex items-center justify-between cursor-pointer hover:bg-white/[0.01] transition-colors"
            >
              <div className="flex items-center gap-3">
                <CheckCircle size={14} className="text-accent-green" />
                <span className="text-sm font-medium">Path Strengths</span>
                <span className="text-[10px] text-text-dim bg-white/[0.03] px-1.5 py-0.5 rounded">{scenario.strengths?.length || 0}</span>
              </div>
              <ChevronDown size={14} className={`text-text-dim transition-transform duration-300 ${showStrengths ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {showStrengths && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-white/[0.04]"
                >
                  <div className="p-5 space-y-2.5">
                    {scenario.strengths?.map((strength, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02]">
                        <CheckCircle size={12} className="text-accent-green/50 shrink-0" />
                        <p className="text-xs text-text-secondary">{strength}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
