import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Compass, BarChart3, Users, Zap, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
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

  const NavLink = ({ item, onClick }) => {
    const isActive = location.pathname === item.path;
    return (
      <Link 
        to={item.path} 
        onClick={onClick}
        className="relative group flex items-center gap-2 py-1"
      >
        <span className={`text-sm font-semibold tracking-wide transition-all duration-300 ${isActive ? 'text-white text-glow' : 'text-white/60 group-hover:text-white'}`}>
          {item.label}
        </span>
        {isActive && (
          <motion.div 
            layoutId="nav-active"
            className="absolute -bottom-1 left-0 right-0 h-[2px] bg-accent-primary shadow-[0_0_8px_rgba(19,191,178,0.8)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </Link>
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
      <div className="px-4 md:px-8 py-4">
        {/* Glassmorphism Floating Nav */}
        <div className="glass-navbar max-w-6xl mx-auto flex items-center justify-between h-16 px-8">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2 group shrink-0">
            <span className="text-white font-bold tracking-tighter text-xl scale-110 origin-left">
              Life<span className="text-accent-primary text-glow">Swap</span>
            </span>
          </Link>

          {/* Desktop nav items */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <NavLink key={item.path} item={item} />
            ))}
          </div>

          {/* Right Side: Profile & Mobile Toggle */}
          <div className="flex items-center gap-5 shrink-0">
            {user && (
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/10 p-0.5 shadow-lg">
                  <img src={user.avatar} alt="" className="w-full h-full object-cover rounded-full" />
                </div>
                <button 
                  onClick={handleLogout} 
                  className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full bg-white/5 text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 border border-transparent transition-all"
                >
                  <LogOut size={16} />
                </button>
              </div>
            )}
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-white/70 hover:text-white transition-all"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="md:hidden mt-4 mx-auto max-w-lg glass-panel bg-black/40 backdrop-blur-2xl border-white/10 overflow-hidden p-6"
            >
              <div className="grid grid-cols-1 gap-4">
                {navItems.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path} 
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 ${location.pathname === item.path ? 'bg-white/10 text-white text-glow border border-white/10' : 'text-white/50 hover:bg-white/5 hover:text-white/80 border border-transparent'}`}
                  >
                    <item.icon size={20} className={location.pathname === item.path ? 'text-accent-primary' : ''} />
                    <span className="font-bold tracking-wide">{item.label}</span>
                  </Link>
                ))}
                <div className="h-[1px] bg-white/10 my-2" />
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-4 px-6 py-4 rounded-2xl text-red-400 hover:bg-red-400/10 transition-all"
                >
                  <LogOut size={20} />
                  <span className="font-bold tracking-wide">Logout</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

