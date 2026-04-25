'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/ui/Navbar';
import Link from 'next/link';
import { Play, Users, BrainCircuit } from 'lucide-react';

interface SimulationItem {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  participants: string;
  description: string;
  imageUrl: string;
}

export default function SimulationsPage() {
  const [simulations, setSimulations] = useState<SimulationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/simulations`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setSimulations(data);
        } else {
          console.error("Failed to load simulations. Ensure backend and API key are configured. Response:", data);
          setSimulations([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Network error:", err);
        setSimulations([]);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-hidden relative">
      <Navbar />
      
      {/* Background Mesh */}
      <div className="bg-mesh" />

      <div className="max-w-7xl mx-auto pt-36 px-6 relative z-10 pb-20">
        <div className="mb-12">
          <h1 className="text-5xl font-black bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4 tracking-tighter">
            Simulation Catalog
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl">
            Browse our library of high-fidelity life scenarios. Choose your path and see where it leads.
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent-primary"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {simulations.map((sim, idx) => (
              <motion.div
                key={sim.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card overflow-hidden group cursor-pointer"
              >
                <div className="h-48 relative overflow-hidden bg-gray-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                  <img 
                    src={sim.imageUrl} 
                    alt={sim.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      target.parentElement!.style.background = 'linear-gradient(135deg, #4A67C1 0%, #39B8C2 25%, #5ED3AC 50%, #BDD95E 75%, #F2D051 100%)';
                    }}
                  />
                  <div className="absolute bottom-4 left-4 z-20 flex gap-2">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-semibold text-accent-primary border border-white/10">
                      {sim.category}
                    </span>
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs font-semibold text-white border border-white/10">
                      {sim.difficulty}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-accent-primary transition-colors">{sim.title}</h3>
                  <p className="text-gray-400 mb-6 line-clamp-2">{sim.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Users className="w-4 h-4" /> {sim.participants} runners
                    </div>
                    
                    <Link href={`/simulation?id=${sim.id}`}>
                      <button className="btn-glass !py-2 !px-4 text-sm group-hover:bg-accent-primary/20 group-hover:text-accent-primary group-hover:border-accent-primary/50 transition-all">
                        Launch <Play className="w-3 h-3" />
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
