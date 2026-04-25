import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Send, TrendingUp, TrendingDown, Minus, Sparkles, RotateCcw, Brain, ChevronDown } from 'lucide-react';
import { generateQuickInsight } from '../lib/simulationEngine';

export default function QuickInsightPage() {
  const [mode, setMode] = useState('quick'); // 'quick' or 'braindump'
  const [input, setInput] = useState('');
  const [brainDump, setBrainDump] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const query = mode === 'quick' ? input : brainDump;
    if (!query.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const insight = generateQuickInsight(query);
    const entry = { query: query.slice(0, 80) + (query.length > 80 ? '...' : ''), ...insight, id: Date.now(), mode };
    setResult(entry);
    setHistory(prev => [entry, ...prev]);
    setLoading(false);
  };

  const sentimentStyles = {
    positive: { color: 'text-accent-green', bg: 'bg-accent-green/10', icon: TrendingUp, label: 'Positive' },
    neutral: { color: 'text-accent-amber', bg: 'bg-accent-amber/10', icon: Minus, label: 'Neutral' },
    negative: { color: 'text-accent-red', bg: 'bg-accent-red/10', icon: TrendingDown, label: 'Caution' },
  };

  return (
    <div className="min-h-screen pt-20 pb-20 px-8 page-enter">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-accent-amber/20 to-accent-red/20 flex items-center justify-center"
          >
            <Zap size={20} className="text-accent-amber" />
          </motion.div>
          <h1 className="text-2xl font-bold tracking-tight mb-1">Quick Insight</h1>
          <p className="text-text-dim text-xs">Instant AI analysis on any life decision</p>
        </div>

        {/* Mode toggle */}
        <div className="flex justify-center gap-1 mb-6 p-1 rounded-xl bg-white/[0.02] border border-white/[0.03] w-fit mx-auto">
          <button
            onClick={() => setMode('quick')}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${mode === 'quick' ? 'bg-white/[0.07] text-text-primary' : 'text-text-dim hover:text-text-secondary'}`}
          >
            <Zap size={11} />
            Quick Query
          </button>
          <button
            onClick={() => setMode('braindump')}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${mode === 'braindump' ? 'bg-white/[0.07] text-text-primary' : 'text-text-dim hover:text-text-secondary'}`}
          >
            <Brain size={11} />
            Brain Dump
          </button>
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="mb-8">
          <AnimatePresence mode="wait">
            {mode === 'quick' ? (
              <motion.div
                key="quick"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="bento-box p-1.5 focus-within:border-accent-primary/20 transition-all duration-300"
              >
                <div className="flex items-center gap-3 px-3">
                  <Sparkles size={15} className="text-text-dim shrink-0" />
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Should I learn Rust or stick with Python?"
                    className="flex-1 py-3.5 bg-transparent text-sm focus:outline-none placeholder:text-text-dim"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="p-2.5 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed transition-all duration-200"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Send size={14} />
                    )}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="braindump"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="bento-box p-5 focus-within:border-accent-primary/20 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Brain size={14} className="text-accent-primary/50" />
                  <span className="text-[11px] font-medium text-text-muted">Brain Dump Mode</span>
                  <span className="text-[9px] text-text-dim">— describe your complex thoughts, worries, and context</span>
                </div>
                <textarea
                  value={brainDump}
                  onChange={(e) => setBrainDump(e.target.value)}
                  placeholder="I'm 28, working as a data analyst in NYC. I've been thinking about switching to AI/ML engineering but I'm worried about the financial hit during the transition. My rent is $2,800/mo, I have student loans of $35k, and my partner isn't sure about the idea. At the same time, I feel stuck in my current role and data analysts seem to be getting replaced by AI tools. I have a background in statistics and I've been doing some online courses..."
                  rows={6}
                  className="w-full bg-transparent text-sm focus:outline-none placeholder:text-text-dim/50 resize-none leading-relaxed"
                />
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.03]">
                  <span className="text-[9px] text-text-dim">{brainDump.length} characters</span>
                  <button
                    type="submit"
                    disabled={loading || !brainDump.trim()}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white text-xs font-medium disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed transition-all duration-200"
                  >
                    {loading ? (
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Sparkles size={12} />
                        Analyze
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick suggestions (only in quick mode) */}
          {mode === 'quick' && (
            <div className="flex gap-1.5 mt-3 overflow-x-auto no-scrollbar">
              {['Start a side project?', 'Learn a new language?', 'Switch tech stacks?', 'Move cities?'].map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setInput(s)}
                  className="shrink-0 px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/[0.04] text-[10px] text-text-dim hover:text-text-secondary transition-colors cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </form>

        {/* Result */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="bento-box p-6 mb-6"
            >
              <div className="flex items-start gap-3 mb-4">
                <Sparkles size={14} className="text-accent-primary/50 mt-0.5 shrink-0" />
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <p className="text-[10px] text-text-dim">
                      {result.mode === 'braindump' ? 'Brain Dump Analysis' : 'Your Decision'}
                    </p>
                    {result.mode === 'braindump' && <Brain size={9} className="text-accent-primary/40" />}
                  </div>
                  <p className="text-xs font-medium">{result.query}</p>
                </div>
              </div>

              {(() => {
                const style = sentimentStyles[result.sentiment];
                const Icon = style.icon;
                return (
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${style.bg} ${style.color} text-[10px] font-medium mb-4`}>
                    <Icon size={11} />
                    {style.label}
                  </div>
                );
              })()}

              <div className="p-4 rounded-xl bg-white/[0.015] border border-white/[0.03] mb-4">
                <p className="text-xs text-text-secondary leading-relaxed">{result.insight}</p>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] text-text-dim">Confidence</span>
                <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.confidence}%` }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="h-full rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary"
                  />
                </div>
                <span className="text-[10px] font-medium text-accent-primary/80">{result.confidence}%</span>
              </div>

              <button
                onClick={() => { setInput(''); setBrainDump(''); setResult(null); }}
                className="flex items-center gap-1.5 text-[10px] text-text-dim hover:text-text-secondary cursor-pointer transition-colors"
              >
                <RotateCcw size={10} />
                New Query
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* History */}
        {history.length > 1 && (
          <div>
            <h3 className="text-[11px] font-medium text-text-dim mb-3 uppercase tracking-wider">Recent</h3>
            <div className="space-y-1.5">
              {history.slice(1, 5).map((entry) => {
                const style = sentimentStyles[entry.sentiment];
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setResult(entry)}
                    className="bento-box px-4 py-3 flex items-center gap-3 cursor-pointer"
                  >
                    <div className={`w-5 h-5 rounded-md ${style.bg} flex items-center justify-center`}>
                      <style.icon size={10} className={style.color} />
                    </div>
                    <span className="text-xs text-text-muted flex-1 truncate">{entry.query}</span>
                    {entry.mode === 'braindump' && <Brain size={9} className="text-accent-primary/30" />}
                    <span className="text-[9px] text-text-dim">{entry.confidence}%</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
