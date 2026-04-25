'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/ui/Navbar';
import { Users, ThumbsUp, MessageSquare, Share2, Tag, Play, Lightbulb, Send, Plus, Loader2, X } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { createClient } from '@/lib/supabase';

interface CommunityScenario {
  id: string;
  title: string;
  author: string;
  upvotes: number;
  tags: string[];
}

interface CommunityInsight {
  id: string;
  scenario: string;
  outcome: string;
  insight: string;
  created_at: string;
  profiles: { username: string; avatar_seed: string };
}

export default function CommunityPage() {
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState<'scenarios' | 'insights'>('scenarios');
  const [scenarios, setScenarios] = useState<CommunityScenario[]>([]);
  const [insights, setInsights] = useState<CommunityInsight[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newScenario, setNewScenario] = useState('');
  const [newOutcome, setNewOutcome] = useState('');
  const [newInsight, setNewInsight] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    if (activeTab === 'scenarios') {
      try {
        const res = await fetch('http://localhost:5000/api/community');
        const data = await res.json();
        setScenarios(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Network error:", err);
      }
    } else {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('community_insights')
        .select('*, profiles(username, avatar_seed)')
        .order('created_at', { ascending: false });
      if (!error) setInsights(data as any || []);
    }
    setLoading(false);
  };

  const submitInsight = async () => {
    if (!user || !newScenario || !newOutcome || !newInsight) return;
    setSubmitting(true);
    const supabase = createClient();
    const { error } = await supabase.from('community_insights').insert({
      user_id: user.id,
      scenario: newScenario,
      outcome: newOutcome,
      insight: newInsight
    });
    
    if (!error) {
      setNewScenario('');
      setNewOutcome('');
      setNewInsight('');
      setShowAddForm(false);
      loadData();
    }
    setSubmitting(false);
  };

  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-hidden relative">
      <Navbar />
      
      {/* Background Mesh */}
      <div className="bg-mesh" />

      <div className="max-w-7xl mx-auto pt-36 px-6 relative z-10 pb-20">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-black bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4 tracking-tighter">
            Community Hub
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            {activeTab === 'scenarios' 
              ? 'Discover and play scenarios created by the LifeSwap community.'
              : 'Real-life wisdom and reflections from shared simulation paths.'}
          </p>

          <div className="flex items-center justify-center gap-4 mb-8">
            <button 
              onClick={() => setActiveTab('scenarios')}
              className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'scenarios' ? 'bg-[#39B8C2] text-black shadow-lg shadow-[#39B8C2]/20' : 'bg-white/5 text-gray-400 hover:text-white'}`}
            >
              Scenarios
            </button>
            <button 
              onClick={() => setActiveTab('insights')}
              className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'insights' ? 'bg-[#5ED3AC] text-black shadow-lg shadow-[#5ED3AC]/20' : 'bg-white/5 text-gray-400 hover:text-white'}`}
            >
              Experience Repository
            </button>
          </div>
        </div>

        {activeTab === 'insights' && (
          <div className="mb-10">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2"><Lightbulb className="text-[#5ED3AC]" /> Life Insights</h2>
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm font-bold"
              >
                {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />} Share Insight
              </button>
            </div>

            {showAddForm && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-8 mb-10 border-[#5ED3AC]/30">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Scenario</label>
                    <input value={newScenario} onChange={e => setNewScenario(e.target.value)} placeholder="e.g. Quitting corporate to start a bakery" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-[#5ED3AC]/50 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Outcome</label>
                    <input value={newOutcome} onChange={e => setNewOutcome(e.target.value)} placeholder="e.g. Initial struggle, but profound peace" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-[#5ED3AC]/50 outline-none" />
                  </div>
                </div>
                <div className="space-y-2 mb-6">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Core Insight / Reflection</label>
                  <textarea value={newInsight} onChange={e => setNewInsight(e.target.value)} rows={3} placeholder="What did you learn about life or yourself?" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-[#5ED3AC]/50 outline-none resize-none" />
                </div>
                <button onClick={submitInsight} disabled={submitting || !newInsight} className="w-full py-4 rounded-xl bg-gradient-to-r from-[#5ED3AC] to-[#39B8C2] text-black font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                  {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />} Post Reflection
                </button>
              </motion.div>
            )}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-12 h-12 animate-spin text-[#39B8C2]" />
          </div>
        ) : activeTab === 'scenarios' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scenarios.map((scenario, idx) => (
              <motion.div
                key={scenario.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-6 flex flex-col justify-between group cursor-pointer hover:border-[#39B8C2]/50 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Users className="w-4 h-4" /> @{scenario.author}
                    </span>
                    <span className="text-sm font-bold text-[#39B8C2] bg-[#39B8C2]/10 px-2 py-1 rounded-md flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" /> {scenario.upvotes.toLocaleString()}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-[#39B8C2] transition-colors">
                    {scenario.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {scenario.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300 flex items-center gap-1">
                        <Tag className="w-3 h-3" /> {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
                  <Link href={`/play?scenario=${encodeURIComponent(scenario.title)}`} className="w-full">
                    <button className="w-full flex items-center justify-center gap-2 py-3 bg-[#39B8C2]/10 rounded-xl text-[#39B8C2] border border-[#39B8C2]/20 hover:bg-[#39B8C2]/20 transition-all font-bold">
                      <Play className="w-4 h-4 fill-[#39B8C2]" /> Play Scenario
                    </button>
                  </Link>
                  <div className="flex items-center gap-4 text-gray-500">
                    <button className="flex items-center gap-1 hover:text-white transition-colors text-sm">
                      <MessageSquare className="w-4 h-4" /> Discuss
                    </button>
                    <button className="flex items-center gap-1 hover:text-white transition-colors text-sm">
                      <Share2 className="w-4 h-4" /> Share
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.length === 0 ? (
              <div className="col-span-full py-20 text-center glass-panel">
                <Lightbulb className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                <p className="text-gray-500">No community reflections yet. Be the first to share!</p>
              </div>
            ) : (
              insights.map((insight, idx) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-panel p-8 border-white/5 hover:border-[#5ED3AC]/20 transition-all"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <img 
                      src={`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${insight.profiles?.avatar_seed || 'default'}`} 
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10"
                    />
                    <div>
                      <div className="text-sm font-bold text-white">@{insight.profiles?.username || 'Anonymous'}</div>
                      <div className="text-[10px] text-gray-500 uppercase tracking-widest">{new Date(insight.created_at).toLocaleDateString()}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="text-[10px] font-black text-[#39B8C2] uppercase tracking-[0.2em] mb-1">Scenario Path</div>
                      <div className="text-lg font-bold text-gray-200">{insight.scenario}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-[#F2D051] uppercase tracking-[0.2em] mb-1">Observed Outcome</div>
                      <div className="text-sm text-gray-400 italic">"{insight.outcome}"</div>
                    </div>
                    <div className="pt-4 border-t border-white/5">
                      <div className="text-[10px] font-black text-[#5ED3AC] uppercase tracking-[0.2em] mb-2">Life Insight</div>
                      <p className="text-gray-300 leading-relaxed">
                        {insight.insight}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}
