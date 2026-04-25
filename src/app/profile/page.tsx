'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { createClient } from '@/lib/supabase';
import Navbar from '@/components/ui/Navbar';
import {
  LogOut, Edit3, Save, X, Heart, Coins, Smile,
  Calendar, Activity, Play, Loader2, Trophy
} from 'lucide-react';

interface SavedSim {
  id: string;
  scenario: string;
  final_health: number;
  final_wealth: number;
  final_happiness: number;
  history: any[];
  turns_played: number;
  played_at: string;
}

export default function ProfilePage() {
  const { user, profile, loading, signOut, refreshProfile } = useAuth();
  const router = useRouter();
  const [savedSims, setSavedSims] = useState<SavedSim[]>([]);
  const [simsLoading, setSimsLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editUsername, setEditUsername] = useState('');
  const [editBio, setEditBio] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (profile) {
      setEditUsername(profile.username || '');
      setEditBio(profile.bio || '');
      loadSavedSims();
    }
  }, [profile]);

  const loadSavedSims = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from('saved_simulations')
      .select('*')
      .order('played_at', { ascending: false })
      .limit(6);
    setSavedSims(data || []);
    setSimsLoading(false);
  };

  const saveProfile = async () => {
    if (!user) return;
    setSaving(true);
    const supabase = createClient();
    await supabase.from('profiles').update({ username: editUsername.trim(), bio: editBio.trim() }).eq('id', user.id);
    await refreshProfile();
    setSaving(false);
    setEditing(false);
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#030303] text-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#39B8C2]" />
      </main>
    );
  }

  if (!user || !profile) return null;

  const avgHappiness = savedSims.length > 0
    ? Math.round(savedSims.reduce((acc, s) => acc + s.final_happiness, 0) / savedSims.length)
    : 0;

  const bestHappiness = savedSims.length > 0
    ? Math.max(...savedSims.map(s => s.final_happiness))
    : 0;

  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-hidden relative">
      <Navbar />
      <div className="bg-mesh" />

      <div className="max-w-5xl mx-auto pt-32 px-6 pb-20 relative z-10">

        {/* Profile Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 mb-8 relative overflow-hidden">
          {/* Gradient accent top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4A67C1] via-[#39B8C2] to-[#5ED3AC]" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-[#39B8C2]/40 shadow-xl shadow-[#39B8C2]/10">
                <img
                  src={`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${profile.avatar_seed || 'default'}&backgroundColor=1a1a2e`}
                  alt="Avatar"
                  className="w-full h-full object-cover bg-black/50"
                />
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 bg-[#5ED3AC] rounded-full border-2 border-[#030303]" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {editing ? (
                <div className="space-y-3">
                  <input value={editUsername} onChange={(e) => setEditUsername(e.target.value)}
                    className="bg-black/50 border border-white/20 rounded-xl px-4 py-2 text-white text-xl font-bold w-full focus:outline-none focus:border-[#39B8C2]/60" />
                  <textarea value={editBio} onChange={(e) => setEditBio(e.target.value)} rows={2}
                    placeholder="Write a short bio..."
                    className="bg-black/50 border border-white/20 rounded-xl px-4 py-2 text-white text-sm w-full focus:outline-none focus:border-[#39B8C2]/60 resize-none" />
                  <div className="flex gap-2">
                    <button onClick={saveProfile} disabled={saving}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5ED3AC] text-black font-bold text-sm hover:opacity-90 transition-all disabled:opacity-50">
                      {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save
                    </button>
                    <button onClick={() => setEditing(false)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 text-white font-medium text-sm hover:bg-white/20 transition-all">
                      <X className="w-4 h-4" /> Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-3xl font-black tracking-tight">{profile.username}</h1>
                  <p className="text-gray-400 mt-1 text-sm">{profile.bio || 'No bio yet.'}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-gray-600">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Joined {new Date(profile.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                    <span className="flex items-center gap-1"><Activity className="w-3.5 h-3.5" /> {user.email}</span>
                  </div>
                </>
              )}
            </div>

            {/* Actions */}
            {!editing && (
              <div className="flex gap-2 shrink-0">
                <button onClick={() => setEditing(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-sm font-medium transition-all">
                  <Edit3 className="w-4 h-4" /> Edit
                </button>
                <button onClick={handleSignOut}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 text-sm font-medium transition-all">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { icon: <Play className="w-5 h-5" />, label: 'Simulations', value: savedSims.length, color: '#39B8C2' },
            { icon: <Trophy className="w-5 h-5" />, label: 'Avg Happiness', value: `${avgHappiness}%`, color: '#5ED3AC' },
            { icon: <Smile className="w-5 h-5" />, label: 'Best Happiness', value: `${bestHappiness}%`, color: '#BDD95E' },
            { icon: <Activity className="w-5 h-5" />, label: 'Total Turns', value: savedSims.reduce((a, s) => a + (s.history?.length || 0), 0), color: '#F2D051' },
          ].map((stat, idx) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.08 }}
              className="glass-panel p-5 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}20`, color: stat.color }}>
                {stat.icon}
              </div>
              <div>
                <div className="text-2xl font-black">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Saved Simulations */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold">Saved Simulations</h2>
            <Link href="/play" className="text-sm text-[#39B8C2] hover:text-[#5ED3AC] font-medium transition-colors">
              + New simulation
            </Link>
          </div>

          {simsLoading ? (
            <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-[#39B8C2]" /></div>
          ) : savedSims.length === 0 ? (
            <div className="glass-panel p-12 text-center">
              <Play className="w-10 h-10 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No simulations yet. Start your first one!</p>
              <Link href="/play">
                <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#4A67C1] to-[#39B8C2] text-black font-bold text-sm hover:opacity-90 transition-all">
                  Launch Simulation
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedSims.map((sim, idx) => (
                <motion.div key={sim.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.06 }}
                  className="glass-panel p-5 hover:border-[#39B8C2]/30 transition-all cursor-pointer group">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#39B8C2]/20 text-[#39B8C2] border border-[#39B8C2]/20">
                      Completed
                    </span>
                    <span className="text-xs text-gray-600">{new Date(sim.played_at).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-bold text-sm mb-4 group-hover:text-[#39B8C2] transition-colors line-clamp-2">{sim.scenario}</h3>
                  <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1 text-red-400"><Heart className="w-3.5 h-3.5 fill-red-400/30" />{sim.final_health}</div>
                    <div className="flex items-center gap-1 text-yellow-400"><Coins className="w-3.5 h-3.5 fill-yellow-400/30" />{sim.final_wealth}</div>
                    <div className="flex items-center gap-1 text-blue-400"><Smile className="w-3.5 h-3.5 fill-blue-400/30" />{sim.final_happiness}</div>
                    <div className="ml-auto text-gray-600">{(sim.history?.length || 0)} turns</div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
