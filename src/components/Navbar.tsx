/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Copy, Check } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Play', path: '/play' },
  { name: 'Features', path: '/features' },
  { name: 'Economy', path: '/economy' },
  { name: 'Store', path: '/store' },
  { name: 'Community', path: '/community' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyIP = () => {
    navigator.clipboard.writeText('play.watermc.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-[60px] py-6",
        "bg-white/[0.03] backdrop-blur-[10px] border-b border-white/[0.05]"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-sans font-extrabold text-2xl tracking-tighter bg-gradient-to-r from-nebula-aqua to-nebula-blue bg-clip-text text-transparent">
            WATERMC.
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "text-[14px] uppercase tracking-[1px] font-medium transition-all hover:opacity-100 relative py-1",
                location.pathname === item.path ? "opacity-100 border-b-2 border-nebula-aqua" : "opacity-70"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Version Tag */}
        <div className="hidden md:block">
          <div className="text-[11px] font-semibold bg-nebula-aqua/15 text-nebula-aqua px-3 py-1 rounded border border-nebula-aqua/30 uppercase">
            v1.20.4+
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-white/5 p-6 md:hidden flex flex-col gap-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-lg font-medium py-2",
                  location.pathname === item.path ? "text-nebula-aqua" : "text-white/70"
                )}
              >
                {item.name}
              </Link>
            ))}
            <button
              onClick={copyIP}
              className="glass p-4 rounded-2xl flex items-center justify-between"
            >
              <span className="text-white/60">play.watermc.com</span>
              {copied ? <Check className="text-green-400" /> : <Copy className="text-nebula-aqua" />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
