import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Play, Clock, Star, ArrowUpRight } from 'lucide-react';

export default function Card({ scenario, index = 0 }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      className="min-w-[300px] max-w-[340px] cursor-pointer group h-full"
      onClick={() => navigate(`/simulation/${scenario.id}`)}
    >
      <div className="glass-card h-full flex flex-col overflow-hidden">
        {/* Image Header with Glass Overlay */}
        <div className="relative h-[200px] overflow-hidden">
          <img 
            src={scenario.image} 
            alt={scenario.title} 
            className="w-full h-full object-cover transition-all duration-700 transform group-hover:scale-110" 
          />
          
          {/* Gradient Overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
          
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-[10px] font-black uppercase tracking-widest border border-white/20 text-white shadow-xl">
              {scenario.category}
            </span>
          </div>
          
          <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 text-white/90">
            <Clock size={12} className="text-accent-primary" />
            <span className="text-[11px] font-bold tracking-tight">{scenario.duration}</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-7 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-extrabold text-white leading-tight group-hover:text-accent-primary transition-all duration-300">
              {scenario.title}
            </h3>
            <div className="bg-white/5 p-2 rounded-lg border border-white/5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
              <ArrowUpRight size={18} className="text-white" />
            </div>
          </div>
          
          <p className="text-white/60 text-[14px] leading-relaxed mb-6 line-clamp-2 font-medium">
            {scenario.subtitle}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-8 mt-auto">
            {scenario.tags?.slice(0, 3).map(tag => (
              <span key={tag} className="px-3 py-1 rounded-lg bg-white/5 text-[11px] text-white/70 font-bold border border-white/5 hover:bg-white/10 transition-colors">
                #{tag}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-between pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5">
              <Star size={12} fill="currentColor" className="text-accent-tertiary" />
              <span className="text-[12px] font-black text-white">{scenario.rating}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[12px] font-black text-accent-primary uppercase tracking-widest text-glow">
                Explore Simulation
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

