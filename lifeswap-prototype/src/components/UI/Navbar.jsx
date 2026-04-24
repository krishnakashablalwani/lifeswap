import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass, BarChart3, Users, Zap, LogOut, Sparkles } from 'lucide-react';

export default function Navbar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/dashboard', label: 'Home', icon: Home },
    { path: '/what-if', label: 'What-If', icon: Compass },
    { path: '/analysis', label: 'Analysis', icon: BarChart3 },
    { path: '/community', label: 'Community', icon: Users },
    { path: '/quick-insight', label: 'Insight', icon: Zap },
  ];

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="px-4 pt-3">
        <div className="glass-strong rounded-2xl max-w-5xl mx-auto">
          <div className="flex items-center justify-between h-12 px-4">
            {/* Logo */}
            <Link to="/dashboard" className="flex items-center gap-2 group shrink-0">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all duration-300">
                <Sparkles size={13} className="text-white" />
              </div>
              <span className="text-sm font-bold tracking-tight">
                <span className="text-text-primary">Life</span>
                <span className="gradient-text-subtle">Swap</span>
              </span>
            </Link>

            {/* Center nav pills */}
            <div className="flex items-center gap-0.5 p-1 rounded-xl bg-white/[0.02] border border-white/[0.03]">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link key={item.path} to={item.path}>
                    <motion.div
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all duration-300 cursor-pointer ${isActive ? 'text-text-primary' : 'text-text-muted hover:text-text-secondary'}`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-lg bg-white/[0.07]"
                          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                        />
                      )}
                      <Icon size={13} strokeWidth={isActive ? 2 : 1.5} className="relative z-10" />
                      <span className="relative z-10 hidden md:inline">{item.label}</span>
                    </motion.div>
                  </Link>
                );
              })}
            </div>

            {/* Profile */}
            <div className="flex items-center gap-2.5 shrink-0">
              {user && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full overflow-hidden ring-[1.5px] ring-white/[0.08] hover:ring-accent-purple/30 transition-all duration-300 cursor-pointer">
                    <img src={user.avatar} alt="" className="w-full h-full object-cover bg-bg-card" />
                  </div>
                  <span className="text-[11px] font-medium text-text-muted hidden lg:inline">{user.name}</span>
                  <button onClick={handleLogout} className="p-1 rounded-md hover:bg-white/[0.04] text-text-dim hover:text-text-secondary transition-all cursor-pointer">
                    <LogOut size={12} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
