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
    <div className="mb-20">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">Future Memories</h2>
          <p className="text-white/40 text-sm mt-1">Glimpses into your simulated destinations</p>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 scroll-smooth">
        {futureMemories.map((memory, i) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="min-w-[280px] max-w-[320px] cursor-pointer group"
          >
            <div className="bento-box h-[380px] flex flex-col group-hover:bg-[#151515]">
              {/* Image Header */}
              <div className="relative h-[200px] overflow-hidden border-b border-white/[0.08]">
                <img 
                  src={memory.image} 
                  alt={memory.caption} 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-105" 
                />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-lg border border-white/10">
                  {memory.mood}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-[10px] font-bold text-accent-primary/80 uppercase tracking-[0.2em] mb-1.5">{memory.scenario}</p>
                <h3 className="text-base font-bold text-white leading-tight mb-4 group-hover:text-accent-primary transition-colors">
                  {memory.caption}
                </h3>
                <div className="mt-auto pt-5 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-[10px] font-medium text-white/40 group-hover:text-white/70 transition-colors uppercase tracking-wider">
                    Sim Snapshot
                  </span>
                  <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/[0.1] flex items-center justify-center group-hover:bg-accent-primary group-hover:border-accent-primary group-hover:text-black transition-all">
                    <Play size={10} fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
