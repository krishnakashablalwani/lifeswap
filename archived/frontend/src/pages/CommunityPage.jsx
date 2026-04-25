import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, ThumbsUp, CheckCircle, MessageSquare, Filter, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { communityInsights } from '../lib/scenarios';

export default function CommunityPage() {
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();
  const scenarioFilters = ['All', ...new Set(communityInsights.map(i => i.scenario))];
  const filtered = filter === 'All' ? communityInsights : communityInsights.filter(i => i.scenario === filter);

  return (
    <div className="min-h-screen pt-20 pb-20 px-8 page-enter">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate('/dashboard')} className="p-2 rounded-xl hover:bg-white/[0.03] cursor-pointer text-text-muted">
            <ArrowLeft size={16} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-green/20 to-accent-tertiary/20 flex items-center justify-center">
              <Users size={15} className="text-accent-green" />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">Real-Life Repository</h1>
              <p className="text-text-dim text-xs mt-0.5">Insights from people who lived these paths</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 mb-6 overflow-x-auto no-scrollbar pb-2">
          <Filter size={12} className="text-text-dim shrink-0" />
          {scenarioFilters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 px-3 py-1 rounded-lg text-[11px] font-medium transition-all duration-300 cursor-pointer ${filter === f ? 'bg-white/[0.08] text-text-primary' : 'text-text-dim hover:text-text-secondary hover:bg-white/[0.02]'}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-8">
          {[
            { value: '891', label: 'Members' },
            { value: '234', label: 'Stories' },
            { value: '82%', label: 'Accuracy' },
          ].map((stat) => (
            <div key={stat.label} className="bento-box p-4 text-center">
              <p className="text-xl font-bold tracking-tight gradient-text-subtle">{stat.value}</p>
              <p className="text-[9px] text-text-dim mt-0.5 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Insights */}
        <div className="space-y-3">
          {filtered.map((insight, i) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="bento-box p-5 group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 flex items-center justify-center text-base">
                  {insight.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium">{insight.author}</span>
                    {insight.verified && <CheckCircle size={11} className="text-accent-green/60" />}
                  </div>
                  <span className="text-[9px] text-text-dim">{insight.timeAgo}</span>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-white/[0.03] text-[9px] font-medium text-text-dim border border-white/[0.04] shrink-0">
                  {insight.scenario}
                </span>
              </div>

              <h3 className="text-sm font-medium mb-2 tracking-tight group-hover:text-text-primary transition-colors">{insight.title}</h3>
              <p className="text-xs text-text-muted leading-relaxed">{insight.content}</p>

              <div className="flex items-center gap-4 mt-4 pt-3 border-t border-white/[0.03]">
                <button className="flex items-center gap-1 text-[10px] text-text-dim hover:text-accent-primary transition-colors cursor-pointer">
                  <ThumbsUp size={11} />
                  <span>{insight.upvotes}</span>
                </button>
                <button className="flex items-center gap-1 text-[10px] text-text-dim hover:text-accent-primary transition-colors cursor-pointer">
                  <MessageSquare size={11} />
                  Reply
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 bento-box p-8 text-center"
        >
          <h3 className="text-sm font-semibold tracking-tight mb-1">Share Your Story</h3>
          <p className="text-xs text-text-muted mb-5">Lived a path? Share your experience.</p>
          <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary text-white text-xs font-medium cursor-pointer glow-button hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300">
            Write Your Insight
          </button>
        </motion.div>
      </div>
    </div>
  );
}
