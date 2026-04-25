import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GitBranch, ChevronDown, ChevronRight, Sparkles, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { scenarios } from '../lib/scenarios';

export default function WhatIfPage() {
  const [selectedScenario, setSelectedScenario] = useState(scenarios[0]);
  const [expandedNode, setExpandedNode] = useState(null);
  const [exploredPaths, setExploredPaths] = useState(new Set());
  const navigate = useNavigate();

  const narrative = selectedScenario.narrative || [];

  const explorePath = (stepIdx, choiceIdx) => {
    const key = `${stepIdx}-${choiceIdx}`;
    setExploredPaths(prev => new Set([...prev, key]));
    setExpandedNode(expandedNode === key ? null : key);
  };

  return (
    <div className="min-h-screen pt-20 pb-20 px-8 page-enter">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate('/dashboard')} className="p-2 rounded-xl hover:bg-white/[0.03] cursor-pointer text-text-muted hover:text-text-secondary transition-colors">
            <ArrowLeft size={16} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-primary/20 to-accent-tertiary/20 flex items-center justify-center">
              <GitBranch size={15} className="text-accent-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">What-If Analysis</h1>
              <p className="text-text-dim text-xs mt-0.5">Explore branching paths and alternative decisions</p>
            </div>
          </div>
        </div>

        {/* Scenario tabs */}
        <div className="flex gap-1.5 mb-10 overflow-x-auto no-scrollbar pb-2">
          {scenarios.map(s => (
            <button
              key={s.id}
              onClick={() => { setSelectedScenario(s); setExploredPaths(new Set()); setExpandedNode(null); }}
              className={`shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 cursor-pointer ${selectedScenario.id === s.id ? 'bg-white/[0.08] text-text-primary' : 'text-text-dim hover:text-text-secondary hover:bg-white/[0.02]'}`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Interactive Tree Branch */}
        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-[18px] top-4 bottom-4 w-px bg-gradient-to-b from-accent-primary/20 via-accent-primary/10 to-transparent" />

          {narrative.map((scene, stepIdx) => (
            <motion.div
              key={stepIdx}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: stepIdx * 0.12, duration: 0.4 }}
              className="relative mb-6 pl-14"
            >
              {/* Node dot with connecting line */}
              <div className="absolute left-[14px] top-5 z-10">
                <div className="w-[9px] h-[9px] rounded-full bg-accent-primary/60 ring-4 ring-bg-primary" />
              </div>

              {/* Day label */}
              <div className="text-[10px] font-medium uppercase tracking-widest text-text-dim mb-2">
                Day {scene.day}
              </div>

              {/* Scene card */}
              <div className="bento-box p-5">
                <h3 className="text-sm font-semibold tracking-tight mb-2">{scene.title}</h3>
                <p className="text-xs text-text-muted leading-relaxed mb-4">{scene.text}</p>

                {/* Decision branches */}
                {scene.choices?.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-[9px] font-medium uppercase tracking-widest text-text-dim mb-2">Decision Points</p>
                    {scene.choices.map((choice, choiceIdx) => {
                      const key = `${stepIdx}-${choiceIdx}`;
                      const isExplored = exploredPaths.has(key);
                      const isExpanded = expandedNode === key;

                      return (
                        <div key={choiceIdx}>
                          {/* Branch button */}
                          <motion.button
                            whileHover={{ x: 3 }}
                            onClick={() => explorePath(stepIdx, choiceIdx)}
                            className={`w-full text-left p-3 rounded-xl transition-all duration-300 cursor-pointer flex items-center gap-3 ${isExpanded ? 'bg-accent-primary/[0.06] border border-accent-primary/20' : 'bg-white/[0.015] border border-white/[0.03] hover:border-white/[0.08]'}`}
                          >
                            {/* Branch connector dot */}
                            <div className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 ${isExplored ? 'bg-accent-primary/15' : 'bg-white/[0.03]'}`}>
                              {isExpanded
                                ? <ChevronDown size={10} className="text-accent-primary" />
                                : <ChevronRight size={10} className={isExplored ? 'text-accent-primary/60' : 'text-text-dim'} />}
                            </div>
                            <span className="text-xs font-medium text-text-secondary flex-1">{choice.text}</span>
                            {choice.impact && (
                              <div className="flex items-center gap-2 text-[9px] text-text-dim shrink-0">
                                <span>😊 {choice.impact.happiness}</span>
                                <span>😰 {choice.impact.stress}</span>
                              </div>
                            )}
                          </motion.button>

                          {/* Expanded analysis */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="ml-8 mt-2 mb-1"
                              >
                                <div className="p-4 rounded-xl bg-accent-primary/[0.03] border border-accent-primary/[0.08]">
                                  <div className="flex items-center gap-2 mb-3">
                                    <Sparkles size={12} className="text-accent-primary/60" />
                                    <span className="text-[10px] font-semibold text-accent-primary/80">Path Analysis</span>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 mb-3">
                                    <div className="text-center p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.03]">
                                      <p className="text-lg font-bold tracking-tight text-accent-green">{choice.impact?.happiness * 10}%</p>
                                      <p className="text-[9px] text-text-dim mt-0.5">Happiness</p>
                                    </div>
                                    <div className="text-center p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.03]">
                                      <p className="text-lg font-bold tracking-tight text-accent-amber">{choice.impact?.stress * 10}%</p>
                                      <p className="text-[9px] text-text-dim mt-0.5">Stress</p>
                                    </div>
                                  </div>
                                  <p className="text-[11px] text-text-muted leading-relaxed">
                                    {choice.impact?.happiness > choice.impact?.stress
                                      ? 'This path leans toward positive outcomes with manageable stress.'
                                      : 'Higher stress path, but may yield significant growth.'}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {/* End node */}
          <div className="relative pl-14">
            <div className="absolute left-[14px] top-5 z-10">
              <div className="w-[9px] h-[9px] rounded-full bg-accent-green/60 ring-4 ring-bg-primary" />
            </div>
            <div className="bento-box p-5 border-accent-green/10">
              <h3 className="text-sm font-semibold tracking-tight text-accent-green">Complete</h3>
              <p className="text-xs text-text-muted mt-1">
                Explored {exploredPaths.size} of {narrative.reduce((acc, s) => acc + (s.choices?.length || 0), 0)} decision points.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
