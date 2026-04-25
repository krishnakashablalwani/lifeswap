import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function RealityCheck({ expectations }) {
  if (!expectations || Object.keys(expectations).length === 0) return null;

  const verdictStyle = (verdict) => {
    if (['Below', 'Harsh', 'Brutal'].includes(verdict)) return { color: 'text-accent-red/80', bg: 'bg-accent-red/8', icon: TrendingDown };
    if (['Realistic', 'Mostly True', 'Mixed'].includes(verdict)) return { color: 'text-accent-amber/80', bg: 'bg-accent-amber/8', icon: Minus };
    return { color: 'text-accent-primary/80', bg: 'bg-accent-primary/8', icon: TrendingUp };
  };

  return (
    <div className="bento-box p-6">
      <h3 className="text-sm font-semibold tracking-tight mb-1">Expectation vs Reality</h3>
      <p className="text-text-dim text-[11px] mb-5">How assumptions compare to simulated outcomes</p>
      
      <div className="space-y-2">
        {Object.entries(expectations).map(([key, val], i) => {
          const style = verdictStyle(val.verdict);
          const Icon = style.icon;
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="grid grid-cols-[1fr_1.2fr_1.2fr_auto] gap-4 items-center py-3 px-4 rounded-xl hover:bg-white/[0.015] transition-colors duration-200"
            >
              <span className="text-xs font-medium text-text-secondary capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
              <span className="text-xs text-text-muted">{val.expected}</span>
              <span className="text-xs text-text-muted">{val.reality}</span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium ${style.color} ${style.bg}`}>
                <Icon size={10} />
                {val.verdict}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
