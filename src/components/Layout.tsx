import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Twitter, Instagram, Shield} from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { theme } = useApp();
  const location = useLocation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const isSubmitPage = location.pathname === '/submit';

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#e0e0e0] font-sans selection:bg-[#9b87f5] selection:text-black relative overflow-x-hidden">
      
      {/* Background ambient cursor glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(155, 135, 245, 0.04), transparent 40%)`
        }}
      />
      
      {/* Grid overlay for texture */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>

      {!isSubmitPage && (
        <>
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 z-[60] bg-[#050505] pointer-events-none"
          style={{ height: 'env(safe-area-inset-top)' }}
        />
        <header className="border-b border-white/5 sticky top-0 bg-[#050505]/80 backdrop-blur-md z-50 pt-[env(safe-area-inset-top)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20 items-center relative">
              
              {/* Left Nav */}
              <div className="flex-1 flex justify-start sm:justify-end sm:pr-8 z-10">
                <Link 
                  to="/archives" 
                  className={cn(
                    "text-[10px] md:text-[11px] uppercase tracking-widest font-bold transition-all duration-300 relative py-2",
                    location.pathname === '/archives' ? "text-[#9b87f5]" : "text-slate-500 hover:text-[#e0e0e0]"
                  )}
                >
                  Articles
                  {location.pathname === '/archives' && (
                    <motion.span 
                      layoutId="nav-indicator-left"
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-[#9b87f5] shadow-[0_0_8px_rgba(155,135,245,0.6)]" 
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              </div>

      {/* Center Logo */}
      <div className="shrink-0 flex justify-center z-10">
        <Link to="/" className="group block outline-none">
          <div className="h-10 md:h-12 w-auto flex items-center justify-center transition-all duration-500 rounded-sm overflow-hidden relative">
            <img 
              src="/logo.png" 
              alt="DAT" 
              className="h-full w-auto object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent && !parent.querySelector('span')) {
                  const span = document.createElement('span');
                  span.textContent = 'DAT';
                  span.className = 'text-[11px] font-bold text-[#9b87f5] tracking-tighter';
                  parent.appendChild(span);
                }
              }}
            />
          </div>
        </Link>
      </div>


              {/* Right Nav */}
              <div className="flex-1 flex justify-end sm:justify-start sm:pl-8 z-10">
                <Link 
                  to="/resources" 
                  className={cn(
                    "text-[10px] md:text-[11px] uppercase tracking-widest font-bold transition-all duration-300 relative py-2",
                    location.pathname === '/resources' ? "text-[#9b87f5]" : "text-slate-500 hover:text-[#e0e0e0]"
                  )}
                >
                  Resources
                  {location.pathname === '/resources' && (
                    <motion.span 
                      layoutId="nav-indicator-right"
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-[#9b87f5] shadow-[0_0_8px_rgba(155,135,245,0.6)]" 
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              </div>

            </div>
          </div>
        </header>
        </>
      )}

      <main className={cn("flex-grow w-full relative z-10", !isSubmitPage && "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12")}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={isSubmitPage ? "h-full" : ""}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {!isSubmitPage && (
        <footer className="border-t border-white/5 mt-auto py-8 bg-[#050505] relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[10px] text-slate-600 flex gap-4 tracking-widest uppercase">
              <span>© {new Date().getFullYear()} D A T</span>
              <span>|</span>
              <span>Philosophers have hitherto only interpreted the world in various ways; the point is to change it.</span>
            </div>
            <div className="flex gap-4 items-center">
              <Link 
  to="/admin" 
  className="text-slate-600 hover:text-[#9b87f5] transition-colors flex items-center gap-1.5"
  title="System Admin"
  aria-label="System Admin"
>
  <Shield className="w-4 h-4" />
</Link>
              <div className="flex gap-4 opacity-50 ml-4">
                <div className="flex gap-4 items-center ml-4">
  <a 
    href="https://x.com/bdiyalektik" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-slate-600 hover:text-[#9b87f5] transition-colors"
  >
    <Twitter className="w-4 h-4" />
  </a>

  <a 
    href="https://instagram.com/bdiyalektik" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-slate-600 hover:text-[#9b87f5] transition-colors"
  >
    <Instagram className="w-4 h-4" />
    
    
  </a>
</div>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
