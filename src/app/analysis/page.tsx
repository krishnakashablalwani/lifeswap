'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/ui/Navbar';
import { Activity, Brain, Target, Shield, TrendingUp, History } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AnalysisPage() {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      try {
        const url = user?.id 
          ? `http://localhost:5000/api/analysis?userId=${user.id}`
          : 'http://localhost:5000/api/analysis';
          
        const res = await fetch(url);
        const d = await res.json();
        setData(d);
      } catch (err) {
        console.error("Failed to fetch analysis:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [user?.id]);

  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-hidden relative">
      <Navbar />
      <div className="bg-mesh" />

      <div className="max-w-7xl mx-auto pt-36 px-6 relative z-10 pb-20">
        <div className="mb-12">
          <h1 className="text-5xl font-black bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4 tracking-tighter">
            Outcome Analysis
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl">
            A comprehensive breakdown of your psychological profile and narrative trajectory across all simulations.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Main Stats */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-8"
              >
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Brain className="text-accent-primary"/> Cognitive Profile</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Emotional Stability</span>
                      <span className="font-bold text-white">{data.emotionalStability}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }} 
                        animate={{ width: `${data.emotionalStability}%` }} 
                        className="h-full bg-gradient-to-r from-accent-primary to-blue-400 rounded-full"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Risk Tolerance</span>
                      <span className="font-bold text-white">{data.riskTolerance}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }} 
                        animate={{ width: `${data.riskTolerance}%` }} 
                        className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Decision Speed</span>
                      <span className="font-bold text-white">{data.decisionSpeed}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }} 
                        animate={{ width: `${data.decisionSpeed}%` }} 
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-panel p-8"
              >
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Activity className="text-accent-primary"/> AI Trajectory Summary</h3>
                <p className="text-gray-300 text-lg leading-relaxed italic border-l-4 border-accent-primary pl-4 py-2 bg-white/5 rounded-r-lg">
                  "{data.historySummary}"
                </p>
              </motion.div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass-panel p-8"
                >
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-accent-primary">Expectation vs Reality</h3>
                  <div className="space-y-6">
                    {(data.expectationVsReality || [
                      { label: 'Career', exp: 80, real: 60 },
                      { label: 'Wealth', exp: 90, real: 75 },
                      { label: 'Happiness', exp: 85, real: 95 }
                    ]).map((item: any, i: number) => (
                      <div key={i}>
                        <div className="text-sm text-gray-400 mb-2">{item.label}</div>
                        <div className="flex gap-2 items-center">
                          <span className="text-xs text-gray-500 w-8">Exp</span>
                          <div className="h-2 flex-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${item.exp}%` }} className="h-full bg-gray-500 rounded-full" />
                          </div>
                          <span className="text-xs text-gray-400 w-8 text-right">{item.exp}</span>
                        </div>
                        <div className="flex gap-2 items-center mt-1">
                          <span className="text-xs text-gray-500 w-8">Real</span>
                          <div className="h-2 flex-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${item.real}%` }} className="h-full bg-accent-primary rounded-full" />
                          </div>
                          <span className="text-xs text-accent-primary w-8 text-right">{item.real}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-panel p-8"
                >
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-blue-400">Emotion Timeline</h3>
                  <div className="relative h-48 mt-4 flex items-end gap-2 border-b border-l border-white/10 p-4">
                    {(data.timeline || [
                      { period: 'Start', value: 40 },
                      { period: 'Mid', value: 70 },
                      { period: 'End', value: 90 }
                    ]).map((point: any, i: number) => (
                      <div key={i} className="flex-1 flex flex-col justify-end items-center group">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${point.value}%` }}
                          className="w-full bg-gradient-to-t from-blue-500/20 to-blue-400 rounded-t-sm relative group-hover:from-blue-400 group-hover:to-blue-300 transition-colors"
                        >
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs opacity-0 group-hover:opacity-100 transition-opacity">{point.value}</span>
                        </motion.div>
                        <span className="text-[10px] text-gray-500 mt-2">{point.period}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-panel p-8 bg-accent-primary/10 border-accent-primary/20"
              >
                <h3 className="text-sm font-semibold uppercase tracking-widest text-accent-primary mb-2">Dominant Trait</h3>
                <div className="text-3xl font-black text-white">{data.dominantTrait}</div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-panel p-8"
              >
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><TrendingUp className="text-accent-primary"/> Recent Outcomes</h3>
                <div className="space-y-4">
                  {data.recentOutcomes?.map((outcome: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                      <span className="text-gray-300 text-sm font-medium">{outcome.label}</span>
                      <span className={`font-bold ${outcome.value >= 70 ? 'text-green-400' : outcome.value <= 40 ? 'text-red-400' : 'text-yellow-400'}`}>
                        {outcome.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}
