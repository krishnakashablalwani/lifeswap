import Navbar from "@/components/ui/Navbar";
import { ChevronRight, Play, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";
import QuickInsight from "@/components/ui/QuickInsight";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-36 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-accent-primary text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Life Simulator</span>
            </div>
            
            <h1 className="heading-xl mb-6">
              Re-engineer <br /> Your <span className="text-accent-primary">Future.</span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Step into high-fidelity AI scenarios. Test your critical life decisions and explore outcomes before they happen.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Link href="/play">
                <button className="btn-accent-glow flex items-center gap-2 py-4 px-8 text-lg">
                  Enter Simulation <Play className="w-5 h-5 fill-black" />
                </button>
              </Link>
              <Link href="/simulations">
                <button className="btn-glass flex items-center gap-2 py-4 px-8 text-lg">
                  View Scenarios <ChevronRight className="w-5 h-5" />
                </button>
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-black text-white">50k+</div>
                <div className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">Simulations</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-black text-white">99.9%</div>
                <div className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">Accuracy</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl md:text-3xl font-black text-white">12+</div>
                <div className="text-[10px] md:text-xs text-gray-500 uppercase tracking-widest">Life Paths</div>
              </div>
            </div>

            <QuickInsight />
          </div>

          {/* Right Visual */}
          <div className="flex-1 w-full max-w-xl relative">
            <div className="relative z-10 glass-panel p-8 aspect-square flex flex-col justify-between overflow-hidden group border-white/20">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-accent-primary/20 rounded-2xl">
                  <TrendingUp className="w-8 h-8 text-accent-primary" />
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400 font-medium">Probability Sync</div>
                  <div className="text-4xl font-bold text-white mt-1">84.2%</div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-[2px]">
                  <div className="h-full w-[84%] bg-gradient-to-r from-accent-primary to-blue-400 rounded-full shadow-[0_0_15px_rgba(82,168,202,0.6)]" />
                </div>
                <p className="text-gray-300 text-lg leading-snug italic font-medium">
                  "Your current trajectory suggests a 12x increase in personal fulfillment by year 3."
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                  <ShieldCheck className="w-5 h-5 text-purple-400 mb-2" />
                  <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Risk Level</div>
                  <div className="text-xl font-bold text-white">Low</div>
                </div>
                <div className="glass-card p-4 bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                  <Sparkles className="w-5 h-5 text-yellow-400 mb-2" />
                  <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">ROI Potential</div>
                  <div className="text-xl font-bold text-white">High</div>
                </div>
              </div>

              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-teal-500/10 blur-[100px] rounded-full group-hover:bg-teal-500/20 transition-all duration-700" />
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-teal-500/10 blur-[120px] rounded-full -z-10" />
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 px-6 bg-black/20 backdrop-blur-3xl border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 glass-panel p-10 flex flex-col justify-between group min-h-[320px]">
              <div>
                <h3 className="text-4xl font-black mb-6 tracking-tight">AI Reality Branching</h3>
                <p className="text-gray-400 text-xl max-w-xl leading-relaxed">
                  Our proprietary engine calculates millions of life-path permutations, visualizing every "What-If" scenario in real-time.
                </p>
              </div>
              <div className="mt-12 flex items-center justify-between">
                <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-[#050505] bg-gradient-to-br from-gray-700 to-gray-900 shadow-xl" />
                  ))}
                  <div className="w-12 h-12 rounded-full border-2 border-[#050505] bg-accent-primary/20 flex items-center justify-center backdrop-blur-sm text-accent-primary font-bold">
                    +1k
                  </div>
                </div>
                <button className="text-accent-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform text-lg">
                  Explore The Engine <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="md:col-span-4 glass-panel p-10 group bg-purple-500/5 border-purple-500/10">
              <div className="mb-8 w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                <ShieldCheck className="w-10 h-10 text-purple-400" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight">Persona Sync</h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                Securely sync your identity to create a digital twin that mirrors your cognitive patterns and biases.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
