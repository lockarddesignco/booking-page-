import React from 'react';
import { PageView } from '../types';
import { Sparkles, Sun, Menu, X } from 'lucide-react';

interface NavbarProps {
  setView: (view: PageView) => void;
  currentView: PageView;
}

const Navbar: React.FC<NavbarProps> = ({ setView, currentView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { label: 'SERVICES', view: PageView.HOME }, // Just scrolls or goes home
    { label: 'WORK', view: PageView.HOME },
    { label: 'AI LAB', view: PageView.AI_LAB },
    { label: 'CONTACT', view: PageView.BOOKING },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#03080c]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-1 cursor-pointer group"
          onClick={() => setView(PageView.HOME)}
        >
          <span className="font-display font-bold text-2xl tracking-tighter text-white">LOCKARD</span>
          <span className="font-display font-bold text-2xl tracking-tighter text-cyan-400 group-hover:text-glow transition-all duration-300">DESIGN</span>
          <span className="font-display font-bold text-2xl tracking-tighter text-white">_CO</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setView(item.view)}
              className={`text-xs font-bold tracking-[0.2em] transition-colors ${
                currentView === item.view ? 'text-cyan-400' : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <div className="h-4 w-[1px] bg-white/10 mx-2" />
          
          <Sun className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
          
          <button 
            onClick={() => setView(PageView.BOOKING)}
            className="ml-4 px-6 py-2 border border-cyan-500/50 text-cyan-400 text-xs font-bold tracking-widest hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-300 btn-glow"
          >
            START PROJECT
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#03080c] border-b border-white/10 p-6 flex flex-col gap-6">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setView(item.view);
                setIsMobileMenuOpen(false);
              }}
              className="text-sm font-bold tracking-[0.2em] text-gray-400 hover:text-white text-left"
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => {
              setView(PageView.BOOKING);
              setIsMobileMenuOpen(false);
            }}
            className="w-full py-3 border border-cyan-500/50 text-cyan-400 text-xs font-bold tracking-widest hover:bg-cyan-500/10"
          >
            START PROJECT
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;