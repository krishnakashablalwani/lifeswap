import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Play, Clock, Star } from 'lucide-react';

export default function Card({ scenario, index = 0, variant = 'default' }) {
  const navigate = useNavigate();

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08, duration: 0.4 }}
        whileHover={{ scale: 1.03, y: -4 }}
        onClick={() => navigate(`/simulation/${scenario.id}`)}
        className="min-w-[180px] cursor-pointer group"
      >
        <div className="relative rounded-2xl overflow-hidden aspect-[3/4] border border-transparent group-hover:border-white/[0.08] transition-all duration-500">
          <img src={scenario.image} alt={scenario.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <p className="text-[10px] text-accent-purple/80 font-medium mb-0.5">{scenario.category}</p>
            <h3 className="text-xs font-semibold leading-tight tracking-tight">{scenario.title}</h3>
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
              <Play size={14} className="text-white ml-0.5" fill="white" />
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ scale: 1.02, y: -4 }}
      onClick={() => navigate(`/simulation/${scenario.id}`)}
      className="min-w-[280px] max-w-[320px] cursor-pointer group"
    >
      <div className="bento-box overflow-hidden">
        {/* Image */}
        <div className="relative h-40 overflow-hidden">
          <img src={scenario.image} alt={scenario.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />
          
          {/* Play hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-12 h-12 rounded-full bg-accent-purple/80 backdrop-blur-sm flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.4)]"
            >
              <Play size={18} className="text-white ml-0.5" fill="white" />
            </motion.div>
          </div>
          
          {/* Category */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-sm text-[9px] font-semibold uppercase tracking-wider" style={{ color: scenario.color }}>
              {scenario.category}
            </span>
          </div>
          
          {/* Duration */}
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-md px-1.5 py-0.5">
            <Clock size={9} className="text-text-muted" />
            <span className="text-[9px] text-text-muted">{scenario.duration}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-sm font-semibold mb-1 tracking-tight group-hover:text-text-primary transition-colors">{scenario.title}</h3>
          <p className="text-text-muted text-xs leading-relaxed mb-3 line-clamp-2">{scenario.subtitle}</p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {scenario.tags?.slice(0, 3).map(tag => (
              <span key={tag} className="px-1.5 py-0.5 rounded-md bg-white/[0.03] text-[9px] text-text-dim font-medium border border-white/[0.04]">{tag}</span>
            ))}
          </div>
          
          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-white/[0.04]">
            <div className="flex items-center gap-1">
              <Star size={11} className="text-accent-amber" fill="#F59E0B" />
              <span className="text-xs font-medium text-text-secondary">{scenario.rating}</span>
            </div>
            <span className="text-[10px] text-text-dim font-medium group-hover:text-accent-purple transition-colors duration-300">
              Simulate →
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
