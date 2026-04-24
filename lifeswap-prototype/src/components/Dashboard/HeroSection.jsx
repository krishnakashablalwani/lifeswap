import { motion } from 'framer-motion';
import { Play, Clock, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HeroSection({ featured }) {
  const navigate = useNavigate();

  return (
    <section className="relative h-[90vh] min-h-[650px] flex items-center overflow-hidden">
      {/* Dynamic bokeh background */}
      <div className="absolute inset-0 bg-bg-primary">
        {/* Base image — very subtle */}
        <img
          src={featured?.image || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=1080&fit=crop'}
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        {/* Heavy gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg-primary via-bg-primary/90 to-bg-primary/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-bg-primary/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/80 via-transparent to-bg-primary" />

        {/* Bokeh orbs — slow-moving ambient light */}
        <div className="bokeh-orb w-[500px] h-[500px] bg-accent-purple/[0.07] top-[10%] left-[15%]" style={{ animationDelay: '0s' }} />
        <div className="bokeh-orb w-[400px] h-[400px] bg-accent-pink/[0.05] bottom-[15%] right-[10%]" style={{ animationDelay: '4s', animationDuration: '15s' }} />
        <div className="bokeh-orb w-[300px] h-[300px] bg-accent-blue/[0.04] top-[40%] right-[30%]" style={{ animationDelay: '8s', animationDuration: '18s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-2xl mx-auto text-center lg:text-left lg:mx-0">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 glass-card px-4 py-1.5 mb-8 !rounded-full"
          >
            <Sparkles size={12} className="text-accent-purple" />
            <span className="text-[11px] font-medium text-text-secondary tracking-wide">AI-POWERED LIFE SIMULATION</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6"
          >
            Experience Your{' '}
            <span className="gradient-text">Future</span>
            <br className="hidden md:block" />
            Before You Live It
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="text-base md:text-lg text-text-secondary mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0"
          >
            Step into alternate realities. Simulate career changes, relocations, 
            and life pivots with AI-driven narratives.
          </motion.p>

          {/* CTA — Netflix-style large glowing Play button */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => featured && navigate(`/simulation/${featured.id}`)}
              className="glow-button relative flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-accent-purple to-accent-pink text-white font-semibold text-base cursor-pointer transition-all duration-300 shadow-[0_0_30px_rgba(139,92,246,0.2)] hover:shadow-[0_0_50px_rgba(139,92,246,0.4)]"
            >
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Play size={16} className="ml-0.5" fill="white" />
              </div>
              Start Simulation
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-6 py-4 rounded-2xl border border-white/[0.08] text-text-secondary text-sm font-medium hover:bg-white/[0.03] hover:text-text-primary transition-all duration-300 cursor-pointer"
            >
              Explore Scenarios
            </motion.button>
          </motion.div>

          {/* Stats — minimal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.5 }}
            className="flex gap-10 mt-16 justify-center lg:justify-start"
          >
            {[
              { value: '10K+', label: 'Simulations' },
              { value: '94%', label: 'Accuracy' },
              { value: '6', label: 'Scenarios' },
            ].map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="text-xl font-bold tracking-tight text-text-primary">{stat.value}</p>
                <p className="text-[11px] text-text-dim mt-0.5 tracking-wide">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating card — premium glass */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, x: 40, y: 10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7, type: 'spring', damping: 20 }}
          className="hidden lg:block absolute right-16 top-1/2 -translate-y-1/2"
        >
          <div
            className="w-64 glass-card overflow-hidden cursor-pointer group hover:border-white/[0.12] transition-all duration-500"
            onClick={() => navigate(`/simulation/${featured.id}`)}
          >
            <div className="relative h-36 overflow-hidden">
              <img src={featured.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />
              {/* Play overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Play size={16} className="text-white ml-0.5" fill="white" />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-accent-purple/80">{featured.category}</span>
                <h3 className="text-sm font-semibold mt-0.5 tracking-tight">{featured.title}</h3>
              </div>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs text-text-muted leading-relaxed line-clamp-2">{featured.subtitle}</p>
              <div className="flex items-center gap-2 text-[10px] text-text-dim mt-2.5">
                <Clock size={10} />
                <span>{featured.duration}</span>
                <span className="ml-auto px-1.5 py-0.5 rounded-md bg-white/[0.04] text-text-muted text-[9px] font-medium">{featured.difficulty}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
