import { motion } from 'framer-motion';

export default function ChoiceOverlay({ choices, onChoice }) {
  if (!choices || choices.length === 0) return null;

  return (
    <div className="mt-10 w-full max-w-xl mx-auto">
      <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-text-dim mb-4">
        Make Your Choice
      </p>
      <div className="flex flex-col gap-2.5">
        {choices.map((choice, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.12, duration: 0.4 }}
            whileHover={{ scale: 1.01, backgroundColor: 'rgba(139, 92, 246, 0.08)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChoice(choice)}
            className="group w-full text-left px-5 py-4 rounded-2xl glass-card hover:border-accent-primary/30 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-xl bg-white/[0.04] flex items-center justify-center text-xs font-semibold text-text-muted group-hover:text-accent-primary group-hover:bg-accent-primary/10 transition-all duration-300">
                {String.fromCharCode(65 + i)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors duration-300">{choice.text}</p>
                {choice.impact && (
                  <div className="flex items-center gap-3 mt-1.5 text-[10px] text-text-dim">
                    <span>😊 +{choice.impact.happiness}</span>
                    <span>😰 +{choice.impact.stress}</span>
                  </div>
                )}
              </div>
              <span className="text-text-dim group-hover:text-accent-primary transition-colors duration-300 text-sm">→</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
