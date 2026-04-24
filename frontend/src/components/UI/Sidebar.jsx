import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Compass, BarChart3, Users, Zap, LogOut, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { path: '/dashboard', label: 'Home', icon: Home, gradient: 'from-accent-blue to-accent-cyan' },
    { path: '/what-if', label: 'What-If', icon: Compass, gradient: 'from-accent-purple to-accent-blue' },
    { path: '/analysis', label: 'Analysis', icon: BarChart3, gradient: 'from-accent-green to-accent-cyan' },
    { path: '/community', label: 'Community', icon: Users, gradient: 'from-accent-pink to-accent-purple' },
    { path: '/quick-insight', label: 'Insight', icon: Zap, gradient: 'from-accent-amber to-accent-red' },
  ];

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 220 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 top-0 bottom-0 z-50 flex flex-col"
    >
      {/* Glass background */}
      <div className="absolute inset-0 bg-bg-secondary/80 backdrop-blur-xl border-r border-white/[0.04]" />

      <div className="relative z-10 flex flex-col h-full py-5">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2.5 px-5 mb-8 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center shrink-0 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-shadow duration-300">
            <Sparkles size={14} className="text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                className="text-sm font-bold tracking-tight whitespace-nowrap"
              >
                <span className="text-text-primary">Life</span>
                <span className="gradient-text-subtle">Swap</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        {/* Nav Items */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`
                    relative flex items-center gap-3 px-3 py-2.5 rounded-xl
                    transition-all duration-300 cursor-pointer group
                    ${isActive
                      ? 'text-text-primary'
                      : 'text-text-muted hover:text-text-secondary'
                    }
                  `}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-xl bg-white/[0.06] border border-white/[0.06]"
                      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    />
                  )}

                  {/* Icon with gradient glow on active */}
                  <div className={`relative z-10 w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${isActive ? `bg-gradient-to-br ${item.gradient} shadow-lg` : 'bg-white/[0.03] group-hover:bg-white/[0.05]'}`}>
                    <Icon size={15} strokeWidth={isActive ? 2 : 1.5} className={isActive ? 'text-white' : ''} />
                  </div>

                  {/* Label */}
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -4 }}
                        className="relative z-10 text-xs font-medium whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {/* Active dot (collapsed mode) */}
                  {isActive && collapsed && (
                    <div className="absolute right-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-accent-purple" />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="px-3 space-y-1">
          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-text-dim hover:text-text-secondary hover:bg-white/[0.03] transition-all duration-300 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-white/[0.03] flex items-center justify-center shrink-0">
              {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[10px] font-medium whitespace-nowrap">
                  Collapse
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Divider */}
          <div className="mx-3 h-px bg-white/[0.04] my-2" />

          {/* User profile */}
          {user && (
            <div className="flex items-center gap-2.5 px-3 py-2">
              <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-white/[0.06] shrink-0">
                <img src={user.avatar} alt="" className="w-full h-full object-cover bg-bg-card" />
              </div>
              <AnimatePresence>
                {!collapsed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 min-w-0"
                  >
                    <p className="text-[11px] font-medium text-text-secondary truncate">{user.name}</p>
                    <p className="text-[9px] text-text-dim truncate">{user.email}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence>
                {!collapsed && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleLogout}
                    className="p-1.5 rounded-lg hover:bg-white/[0.05] text-text-dim hover:text-text-secondary transition-all cursor-pointer shrink-0"
                  >
                    <LogOut size={13} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
