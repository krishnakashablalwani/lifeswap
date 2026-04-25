'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/ui/Navbar';
import { Film, Play, ChevronLeft, ChevronRight, Share2, X } from 'lucide-react';
import Image from 'next/image';

interface Scene {
  id: string;
  caption: string;
  description: string;
  imageUrl: string;
}

export default function ReelPage() {
  const [scenario, setScenario] = useState('Become a full-time digital nomad');
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const generateReel = async () => {
    if (!scenario.trim()) return;
    setLoading(true);
    setScenes([]);
    setCurrentIndex(0);

    try {
      const res = await fetch('http://localhost:5000/api/reel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario })
      });
      const data = await res.json();
      if (Array.isArray(data)) {
        setScenes(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const nextScene = () => {
    if (currentIndex < scenes.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const prevScene = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  return (
    <main className="min-h-screen bg-[#030303] text-white overflow-hidden relative">
      <Navbar />
      <div className="bg-mesh" />

      <div className="max-w-5xl mx-auto pt-36 px-6 relative z-10 pb-20">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-black bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4 tracking-tighter flex items-center justify-center gap-4">
            <Film className="w-10 h-10 text-accent-primary" /> Life Reels
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Generate a cinematic timeline of key moments for any life path.
          </p>
        </div>

        {scenes.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-10 text-center max-w-2xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="text"
                value={scenario}
                onChange={(e) => setScenario(e.target.value)}
                className="flex-1 bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-accent-primary"
                placeholder="Enter a life path to visualize..."
              />
              <button 
                onClick={generateReel}
                disabled={loading}
                className="btn-accent-glow flex items-center justify-center gap-2 py-4 px-8 shrink-0"
              >
                {loading ? 'Generating...' : <><Play className="w-5 h-5 fill-black" /> Generate</>}
              </button>
            </div>
            {loading && (
              <div className="mt-12 flex flex-col items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent-primary mb-4"></div>
                <p className="text-gray-400">Directing scenes...</p>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="max-w-md mx-auto">
            {/* Story Container */}
            <div className="relative aspect-[9/16] bg-black rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] group">
              
              {/* Progress Bars */}
              <div className="absolute top-4 left-4 right-4 z-20 flex gap-2">
                {scenes.map((_, idx) => (
                  <div key={idx} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-white"
                      initial={{ width: idx < currentIndex ? '100%' : '0%' }}
                      animate={{ width: idx < currentIndex ? '100%' : idx === currentIndex ? '100%' : '0%' }}
                      transition={{ duration: idx === currentIndex ? 5 : 0, ease: 'linear' }}
                      onAnimationComplete={() => {
                        if (idx === currentIndex) nextScene();
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Scene Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <img 
                    src={scenes[currentIndex].imageUrl} 
                    alt="Scene"
                    className="object-cover w-full h-full opacity-60"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      target.parentElement!.style.background = 'linear-gradient(180deg, #4A67C1 0%, #39B8C2 25%, #5ED3AC 50%, #BDD95E 75%, #F2D051 100%)';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h2 className="text-3xl font-black mb-4 text-white leading-tight">
                        {scenes[currentIndex].caption}
                      </h2>
                      <p className="text-gray-300 text-lg">
                        {scenes[currentIndex].description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Zones */}
              <div className="absolute inset-y-0 left-0 w-1/3 z-10 cursor-pointer" onClick={prevScene} />
              <div className="absolute inset-y-0 right-0 w-2/3 z-10 cursor-pointer" onClick={() => {
                // If we click on right side, it should move to next, but we don't want to skip the animation if it's currently running.
                // For simplicity, we just force next.
                nextScene();
              }} />

              {/* Controls Overlay */}
              <div className="absolute top-8 right-4 z-20 flex gap-2">
                <button onClick={() => {setScenes([]); setCurrentIndex(0);}} className="w-10 h-10 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
