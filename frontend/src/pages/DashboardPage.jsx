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
    <div className="min-h-screen pb-20 page-enter">
      {/* Hero */}
      <HeroSection featured={featured} />

      {/* Content — generous negative space */}
      <div className="max-w-6xl mx-auto px-6 -mt-16 relative z-10">
        {/* Featured Scenarios */}
        <Carousel title="Featured Scenarios" subtitle="Curated life paths to explore">
          {scenarios.map((s, i) => (
            <Card key={s.id} scenario={s} index={i} />
          ))}
        </Carousel>

        {/* Trending */}
        <Carousel title="Trending Paths" subtitle="Most simulated this week">
          {trending.map((s, i) => (
            <Card key={s.id} scenario={s} index={i} variant="compact" />
          ))}
        </Carousel>

        {/* AI Life Reel — horizontal slider */}
        <LifeReel />

        {/* Recommended */}
        <Carousel title="Recommended for You" subtitle="Based on your interests">
          {recommended.map((s, i) => (
            <Card key={s.id} scenario={s} index={i} />
          ))}
        </Carousel>

        {/* Minimal CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 bento-box p-12 text-center relative overflow-hidden"
        >
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/[0.04] via-transparent to-accent-pink/[0.04]" />
          <div className="relative">
            <h2 className="text-2xl font-bold tracking-tight mb-2">Ready to explore your future?</h2>
            <p className="text-text-muted text-sm mb-8 max-w-md mx-auto">
              Every path you don't explore is a question you'll always ask.
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="glow-button px-8 py-3.5 rounded-2xl bg-gradient-to-r from-accent-purple to-accent-pink text-white font-medium text-sm shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:shadow-[0_0_50px_rgba(139,92,246,0.3)] transition-all duration-300 cursor-pointer"
            >
              Launch a Simulation →
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
