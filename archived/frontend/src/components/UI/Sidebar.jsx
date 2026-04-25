import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Compass, BarChart3, Users, Zap, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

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
    <motion.aside
      animate={{ width: collapsed ? 68 : 220 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 top-0 bottom-0 z-50 flex flex-col bg-[#0A0A0A] border-r border-white/[0.08]"
    >
      <div className="relative z-10 flex flex-col h-full py-5">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2.5 px-5 mb-8 group overflow-hidden">
          <div className="flex items-center justify-center shrink-0">
             <span className="text-white font-bold tracking-tight text-lg">L<span className="text-accent-primary">S</span></span>
          </div>
        </Link>

        {/* Nav Items */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path}>
                <div
                  className={`
                    relative flex items-center gap-3 px-3 py-2.5 rounded-lg
                    transition-all duration-200 cursor-pointer group
                    ${isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-white/50 hover:bg-white/[0.04] hover:text-white'
                    }
                  `}
                >
                  {/* Icon */}
                  <div className="relative z-10 w-8 h-8 rounded-lg flex items-center justify-center shrink-0">
                    <Icon size={16} strokeWidth={isActive ? 2 : 1.5} />
                  </div>

                  {/* Label */}
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -4 }}
                        className="relative z-10 text-sm font-medium whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="px-3 space-y-1">
          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.04] transition-all duration-200 cursor-pointer"
          >
            <div className="w-8 h-8 flex items-center justify-center shrink-0">
              {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium whitespace-nowrap">
                  Collapse
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.aside>
  );
}
