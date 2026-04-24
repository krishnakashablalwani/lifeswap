import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const futureMemories = [
  { id: 1, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=500&fit=crop', caption: 'Morning coffee with a view of the Eiffel Tower', scenario: 'Paris Relocation', mood: '☕' },
  { id: 2, image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=500&fit=crop', caption: 'First day at the AI research lab', scenario: 'AI Research', mood: '🔬' },
  { id: 3, image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=500&fit=crop', caption: 'Celebrating the first round of funding', scenario: 'Startup Life', mood: '🎉' },
  { id: 4, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=500&fit=crop', caption: 'Working from a Bali beach café', scenario: 'Digital Nomad', mood: '🏖️' },
  { id: 5, image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=500&fit=crop', caption: 'Graduation day — finally, Dr. You', scenario: 'Medical School', mood: '🎓' },
  { id: 6, image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=500&fit=crop', caption: 'Your first solo gallery exhibition', scenario: 'Artist Life', mood: '🎨' },
];

export default function LifeReel() {
  return (
    <div className="mb-12">
      <div className="flex items-end justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Future Memories</h2>
          <p className="text-text-dim text-xs mt-0.5">Glimpses of your possible futures</p>
        </div>
      </div>

      {/* Horizontal scroll slider */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {futureMemories.map((memory, i) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            whileHover={{ scale: 1.03, y: -4 }}
            className="relative group cursor-pointer shrink-0 w-48 rounded-2xl overflow-hidden aspect-[3/4] border border-transparent hover:border-white/[0.08] transition-all duration-500"
          >
            <img src={memory.image} alt={memory.caption} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            
            {/* Dark overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
            
            {/* Mood floating */}
            <div className="absolute top-3 right-3 text-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
              {memory.mood}
            </div>
            
            {/* Caption — always partially visible */}
            <div className="absolute bottom-0 left-0 right-0 p-3.5">
              <p className="text-[11px] font-medium leading-tight mb-1 opacity-90 group-hover:opacity-100 transition-opacity">{memory.caption}</p>
              <span className="text-[9px] text-accent-purple/70 font-medium">{memory.scenario}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
