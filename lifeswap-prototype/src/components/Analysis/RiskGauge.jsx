import { motion } from 'framer-motion';

export default function RiskGauge({ probability }) {
  const circumference = 2 * Math.PI * 60;
  const offset = circumference - (probability / 100) * circumference;
  
  const getColor = (p) => {
    if (p >= 70) return '#10B981';
    if (p >= 45) return '#F59E0B';
    return '#E50914';
  };

  const getLabel = (p) => {
    if (p >= 70) return 'Favorable';
    if (p >= 45) return 'Moderate';
    return 'Challenging';
  };

  const color = getColor(probability);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
          <circle
            cx="70"
            cy="70"
            r="60"
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth="6"
          />
          <motion.circle
            cx="70"
            cy="70"
            r="60"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ filter: `drop-shadow(0 0 6px ${color}30)` }}
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold tracking-tight"
            style={{ color }}
          >
            {probability}%
          </motion.span>
          <span className="text-[10px] text-text-dim mt-0.5">{getLabel(probability)}</span>
        </div>
      </div>
    </div>
  );
}
