'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/ui/Navbar';
import { Sparkles, ArrowRight, Loader2, BarChart2 } from 'lucide-react';

export default function WhatIfPage() {
  const [scenario, setScenario] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scenario.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('http://localhost:5000/api/what-if', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ scenario }),
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Failed to fetch projection", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-hidden relative">
      <Navbar />
      
      {/* Background Mesh */}
      <div className="bg-mesh" />

      <div className="max-w-4xl mx-auto pt-36 px-6 relative z-10 pb-20">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-black bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4 tracking-tighter">
            What-If Engine
          </h1>
          <p className="text-xl text-gray-400">
            Describe any life scenario and our predictive engine will generate a comprehensive outcome projection.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-2 md:p-4 mb-12"
        >
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              placeholder="e.g., What if I moved to Japan to learn swordsmithing?"
              className="flex-1 bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-lg focus:outline-none focus:border-accent-primary/50 transition-colors placeholder:text-gray-600"
              disabled={loading}
            />
            <button 
              type="submit" 
              disabled={loading || !scenario.trim()}
              className="btn-glass !py-4 !px-8 flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing...</>
              ) : (
                <><Sparkles className="w-5 h-5" /> Simulate <ArrowRight className="w-5 h-5 ml-1" /></>
              )}
            </button>
          </form>
        </motion.div>

        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="md:col-span-2 glass-card p-8">
                <h3 className="text-2xl font-bold mb-4 text-accent-primary">Projection Report</h3>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  {result.projection}
                </p>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Original Input</span>
                  <p className="mt-1 font-medium italic text-gray-400">"{result.originalScenario}"</p>
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="glass-card p-6 flex-1 flex flex-col justify-center bg-accent-primary/5 border-accent-primary/20">
                  <div className="flex items-center gap-3 mb-2 text-accent-primary">
                    <BarChart2 className="w-5 h-5" />
                    <h4 className="font-semibold">Success Prob.</h4>
                  </div>
                  <div className="text-5xl font-black">{result.metrics.successProbability}%</div>
                </div>
                
                <div className="glass-card p-6 flex-1 flex flex-col justify-center">
                  <h4 className="text-sm text-gray-400 mb-1">Stress Level</h4>
                  <div className="flex items-end gap-2">
                    <div className="text-3xl font-bold text-red-400">{result.metrics.stressLevel}</div>
                    <span className="text-gray-500 mb-1">/ 100</span>
                  </div>
                </div>

                <div className="glass-card p-6 flex-1 flex flex-col justify-center">
                  <h4 className="text-sm text-gray-400 mb-1">Growth Potential</h4>
                  <div className="flex items-end gap-2">
                    <div className="text-3xl font-bold text-green-400">{result.metrics.growthPotential}</div>
                    <span className="text-gray-500 mb-1">/ 100</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
