import { motion } from 'framer-motion';
import { AlertTriangle, Clock, DollarSign, TrendingUp, Sparkles } from 'lucide-react';

export default function RegretCalculator({ scenario, probability }) {
  const timeCost = scenario?.duration === '15 min' ? '6 months' : scenario?.duration === '20 min' ? '12 months' : '9 months';
  const moneyCost = scenario?.category === 'Relocation' ? '$15,000–$40,000' : scenario?.category === 'Career' ? '$5,000–$20,000' : '$3,000–$12,000';
  const regretScore = Math.max(10, 100 - probability);
  const efficiencyScore = Math.min(98, probability + Math.floor(Math.random() * 10) + 5);

  return (
    <div className="bento-box p-6 relative overflow-hidden">
      {/* Subtle gradient accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent-amber/[0.04] to-transparent rounded-bl-full" />

      <div className="relative">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-amber/20 to-accent-red/20 flex items-center justify-center">
            <AlertTriangle size={14} className="text-accent-amber" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">Regret Calculator</h3>
            <p className="text-[10px] text-text-dim">Cost of inaction vs. simulation efficiency</p>
          </div>
        </div>

        {/* Two main metrics side by side */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {/* Potential cost of bad decision */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div className="flex items-center gap-1.5 mb-2.5">
              <DollarSign size={11} className="text-accent-red/60" />
              <span className="text-[9px] font-medium text-text-dim uppercase tracking-wider">Money at Risk</span>
            </div>
            <p className="text-lg font-bold tracking-tight text-accent-red/80">{moneyCost}</p>
            <p className="text-[10px] text-text-dim mt-1">If decision fails</p>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div className="flex items-center gap-1.5 mb-2.5">
              <Clock size={11} className="text-accent-amber/60" />
              <span className="text-[9px] font-medium text-text-dim uppercase tracking-wider">Time at Risk</span>
            </div>
            <p className="text-lg font-bold tracking-tight text-accent-amber/80">{timeCost}</p>
            <p className="text-[10px] text-text-dim mt-1">Recovery period</p>
          </div>
        </div>

        {/* Regret vs Efficiency bars */}
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-text-muted font-medium">Regret Probability</span>
              <span className="text-[10px] font-bold text-accent-red/70">{regretScore}%</span>
            </div>
            <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${regretScore}%` }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-accent-red/50 to-accent-red/80"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1">
                <Sparkles size={9} className="text-accent-green/60" />
                <span className="text-[10px] text-text-muted font-medium">LifeSwap Efficiency Score</span>
              </div>
              <span className="text-[10px] font-bold text-accent-green/80">{efficiencyScore}%</span>
            </div>
            <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${efficiencyScore}%` }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-accent-green/50 to-accent-green/80"
              />
            </div>
          </div>
        </div>

        {/* Bottom insight */}
        <div className="mt-4 pt-3 border-t border-white/[0.03]">
          <p className="text-[10px] text-text-dim leading-relaxed">
            <TrendingUp size={10} className="inline text-accent-green/60 mr-1" />
            Simulating first saves an estimated <span className="text-accent-green/80 font-medium">{moneyCost}</span> and <span className="text-accent-green/80 font-medium">{timeCost}</span> of potential regret.
          </p>
        </div>
      </div>
    </div>
  );
}
