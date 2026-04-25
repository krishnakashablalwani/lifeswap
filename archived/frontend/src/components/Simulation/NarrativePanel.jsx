import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function TypewriterText({ text, speed = 25, onComplete }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
        onComplete?.();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span>
      {displayed}
      {!done && <span className="inline-block w-[2px] h-[1em] bg-accent-primary/70 ml-0.5 animate-pulse align-text-bottom" />}
    </span>
  );
}

export default function NarrativePanel({ scene, revealed }) {
  const [titleDone, setTitleDone] = useState(false);

  useEffect(() => {
    setTitleDone(false);
  }, [scene?.day]);

  if (!scene) return null;

  return (
    <div className="text-center">
      {/* Title — typewriter */}
      <motion.h2
        key={`title-${scene.day}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="text-3xl md:text-4xl font-bold tracking-tight mb-5 leading-tight"
      >
        <TypewriterText
          text={scene.title}
          speed={35}
          onComplete={() => setTitleDone(true)}
        />
      </motion.h2>

      {/* Body text — fades in after title typewriter completes */}
      <motion.div
        key={`text-${scene.day}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: titleDone && revealed ? 1 : 0, y: titleDone && revealed ? 0 : 8 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-xl mx-auto">
          {scene.text}
        </p>
      </motion.div>

      {/* Mood chip */}
      {scene.mood && titleDone && revealed && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 glass-card !rounded-full text-[11px] font-medium text-text-muted"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary/60" />
          Current Mood: {scene.mood}
        </motion.div>
      )}
    </div>
  );
}
