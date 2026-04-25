'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Menu, X, ChevronRight, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarDropdownOpen, setAvatarDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, profile, loading, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAvatarDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSignOut = async () => {
    await signOut();
    setAvatarDropdownOpen(false);
    router.push('/');
  };

  const navLinks = [
    { name: 'Play', href: '/play' },
    { name: 'Simulations', href: '/simulations' },
    { name: 'Persona', href: '/persona' },
    { name: 'Reels', href: '/reel' },
    { name: 'Analysis', href: '/analysis' },
    { name: 'Community', href: '/community' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 transition-all duration-500">
      <div className={`
        relative flex items-center justify-between w-full max-w-7xl px-6 py-2
        transition-all duration-500
        ${isScrolled ? 'glass-navbar scale-[0.98] top-2' : 'bg-transparent'}
      `}>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10">
            <Image
              src="/logo.png"
              alt="LifeSwap Logo"
              fill
              className="object-contain group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-blue-400 blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          <span className="text-2xl font-black bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-fill-transparent tracking-tighter">
            LifeSwap
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#39B8C2] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          {/* Auth section */}
          {loading ? (
            <div className="w-9 h-9 rounded-full bg-white/10 animate-pulse" />
          ) : user && profile ? (
            /* Avatar + dropdown */
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setAvatarDropdownOpen(!avatarDropdownOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/10 transition-all border border-white/10 hover:border-[#39B8C2]/40"
              >
                <div className="w-7 h-7 rounded-lg overflow-hidden border border-[#39B8C2]/30">
                  <img
                    src={`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${profile.avatar_seed || 'default'}&backgroundColor=1a1a2e`}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm font-medium text-gray-200 max-w-[100px] truncate">{profile.username}</span>
              </button>

              {/* Dropdown */}
              {avatarDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 glass-panel py-1 border border-white/10 shadow-xl shadow-black/50 z-50">
                  <Link href="/profile" onClick={() => setAvatarDropdownOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                    <LayoutDashboard className="w-4 h-4" /> Profile
                  </Link>
                  <div className="h-px bg-white/10 my-1" />
                  <button onClick={handleSignOut}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors">
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Not logged in */
            <div className="flex items-center gap-3">
              <Link href="/login">
                <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors px-4 py-2 rounded-xl hover:bg-white/10">
                  Sign In
                </button>
              </Link>
              <Link href="/register">
                <button className="btn-accent-glow flex items-center gap-2 py-2 px-6 text-sm">
                  Get Started <ChevronRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-black/90 backdrop-blur-xl p-8 flex flex-col gap-8">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)}><X className="w-8 h-8" /></button>
          </div>

          {/* Mobile user info */}
          {user && profile && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#39B8C2]/40">
                <img src={`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${profile.avatar_seed || 'default'}&backgroundColor=1a1a2e`} alt="avatar" className="w-full h-full" />
              </div>
              <div>
                <div className="font-bold">{profile.username}</div>
                <div className="text-xs text-gray-500">{user.email}</div>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-6 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-3xl font-bold hover:text-[#39B8C2] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-3">
            {user ? (
              <>
                <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full flex items-center justify-center gap-2 py-4 text-xl btn-glass">
                    <User className="w-5 h-5" /> My Profile
                  </button>
                </Link>
                <button onClick={() => { handleSignOut(); setMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 py-4 text-xl text-red-400 border border-red-500/20 rounded-xl hover:bg-red-500/10 transition-all">
                  <LogOut className="w-5 h-5" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full py-4 text-xl btn-glass">Sign In</button>
                </Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                  <button className="w-full btn-accent-glow py-4 text-xl">Get Started</button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
