import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('demo@lifeswap.ai');
  const [password, setPassword] = useState('password');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    onLogin({
      id: 1,
      name: 'Test User',
      email: email,
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d'
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center relative overflow-hidden px-4">
      {/* Absolute minimal background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo area */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="text-white font-bold tracking-tight text-3xl">Life<span className="text-accent-primary">Swap</span></span>
          </motion.div>
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-2xl font-bold tracking-tight text-white mb-2"
          >
            Log in to your account
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-white/50 text-sm"
          >
            Enter your credentials to access the simulation dashboard.
          </motion.p>
        </div>

        {/* Login Form */}
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="bento-box p-8"
        >
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1.5 uppercase tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/30">
                  <Mail size={16} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-minimal w-full pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-white/70 uppercase tracking-wide">
                  Password
                </label>
                <a href="#" className="text-xs font-medium text-white/50 hover:text-white transition-colors">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/30">
                  <Lock size={16} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-minimal w-full pl-10"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary w-full mt-4 h-11 text-sm font-bold flex items-center justify-center gap-2"
            >
              Sign In <ArrowRight size={16} />
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-white/50 border-t border-white/[0.04] pt-6">
            Don't have an account?{' '}
            <a href="#" className="text-white hover:underline font-medium">Sign up</a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
