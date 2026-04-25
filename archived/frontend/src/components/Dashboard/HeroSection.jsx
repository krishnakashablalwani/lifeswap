import { motion } from 'framer-motion';
import { Play, Sparkles, Compass, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HeroSection({ featured }) {
  const navigate = useNavigate();

  return (
    <section className="relative pt-40 pb-32 min-h-[85vh] flex flex-col justify-center overflow-hidden">
      {/* Decorative Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-[10%] opacity-20 hidden lg:block"
      >
        <div className="glass-panel p-4 rotate-12">
          <Compass size={40} className="text-accent-primary" />
        </div>
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-[10%] opacity-20 hidden lg:block"
      >
        <div className="glass-panel p-4 -rotate-12">
          <Zap size={40} className="text-accent-tertiary" />
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
        {/* Badge */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8 }}
           className="inline-flex items-center gap-3 glass-panel px-6 py-2 rounded-full mb-10 bg-white/5 border-white/10 shadow-lg"
        >
          <div className="w-2 h-2 rounded-full bg-accent-primary animate-pulse shadow-[0_0_8px_#13bfb2]" />
          <span className="text-[11px] font-black text-white/80 tracking-[0.2em] uppercase">
            Evolutionary AI Life Simulations
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="heading-xl mb-10"
        >
          See Your Potential <br />
          <span className="text-glow opacity-80 italic">Before It Happens.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto mb-14 leading-relaxed font-medium"
        >
          Step into high-fidelity AI-generated futures. Experience career pivots, 
          global relocations, and alternate lives through our neural simulation engine.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button 
            onClick={() => featured && navigate(`/simulation/${featured.id}`)}
            className="btn-accent-glow group flex items-center gap-3 px-10 py-4 h-14 scale-105"
          >
            <Play size={18} fill="black" />
            <span className="text-base font-black tracking-tight">START SIMULATION</span>
          </button>
          
          <button className="btn-glass group hover:bg-white/10 px-10 py-4 h-14 border-white/10">
            <Compass size={18} className="group-hover:rotate-45 transition-transform" />
            <span className="text-base font-bold tracking-tight">EXPLORE PATHS</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}

