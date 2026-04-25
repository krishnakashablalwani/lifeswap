import { motion } from 'framer-motion';
import HeroSection from '../components/Dashboard/HeroSection';
import Carousel from '../components/UI/Carousel';
import Card from '../components/UI/Card';
import LifeReel from '../components/Dashboard/LifeReel';
import { scenarios } from '../lib/scenarios';

export default function DashboardPage() {
  const featured = scenarios[0];
  const trending = scenarios.slice(1, 5);
  const recommended = [...scenarios].reverse();

  return (
    <div className="min-h-screen pb-32">
      {/* Hero */}
      <HeroSection featured={featured} />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 -mt-20 relative z-20">
        
        {/* Featured Scenarios */}
        <div className="mb-24">
          <Carousel title="Featured Scenarios" subtitle="Curated life paths to explore">
            {scenarios.map((s, i) => (
              <Card key={s.id} scenario={s} index={i} />
            ))}
          </Carousel>
        </div>

        {/* Trending */}
        <div className="mb-24">
          <Carousel title="Trending Paths" subtitle="Most simulated this week">
            {trending.map((s, i) => (
              <Card key={s.id} scenario={s} index={i} />
            ))}
          </Carousel>
        </div>

        {/* AI Life Reel */}
        <div className="mb-32">
          <LifeReel />
        </div>

        {/* Recommended */}
        <div className="mb-32">
          <Carousel title="Recommended for You" subtitle="Based on your interests">
            {recommended.map((s, i) => (
              <Card key={s.id} scenario={s} index={i} />
            ))}
          </Carousel>
        </div>

        {/* Premium CTA Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-16 text-center relative overflow-hidden bg-white/5 border-white/10 shadow-2xl"
        >
          {/* Decorative background for the CTA */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-transparent to-accent-secondary/10 pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 text-white text-glow">
              Your Alternate Life <br /> Awaits Exploration.
            </h2>
            <p className="text-white/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">
              Every decision you haven't made is a simulation waiting to happen. 
              Step into the neural grid and experience your potential.
            </p>
            <button className="btn-accent-glow px-12 py-4 h-14 text-base scale-110">
              LAUNCH NEURAL INTERFACE
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

