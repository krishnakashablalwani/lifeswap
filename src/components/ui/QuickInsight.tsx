'use client';

import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function QuickInsight() {
  const [insight, setInsight] = useState<{ quote: string; author: string } | null>(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/insight')
      .then(res => res.json())
      .then(data => {
        if (data.quote) {
          setInsight(data);
        }
      })
      .catch(err => console.error(err));
  }, []);

  if (!insight) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 mt-12 bg-accent-primary/10 border-accent-primary/20 max-w-2xl mx-auto lg:mx-0 flex gap-4 items-start"
    >
      <div className="p-3 bg-accent-primary/20 rounded-xl shrink-0">
        <Sparkles className="w-6 h-6 text-accent-primary" />
      </div>
      <div>
        <h4 className="text-sm font-semibold uppercase tracking-widest text-accent-primary mb-2">Daily AI Insight</h4>
        <p className="text-gray-300 text-lg leading-relaxed italic mb-2">"{insight.quote}"</p>
        <div className="text-xs text-gray-500 font-medium">— {insight.author}</div>
      </div>
    </motion.div>
  );
}
