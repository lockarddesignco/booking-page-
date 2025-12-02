import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { PageView } from '../types';

interface HeroProps {
  setView: (view: PageView) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#03080c]/50 to-[#03080c] pointer-events-none"></div>
      
      {/* Glowing Orbs/Particles matching image */}
      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee] animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_15px_#22d3ee] animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/3 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_12px_#22d3ee] animate-float"></div>
      <div className="absolute top-20 left-20 w-[1px] h-20 bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent opacity-50"></div>
      
      {/* Corner accents */}
      <div className="absolute top-32 left-10 w-4 h-4 border-l border-t border-cyan-500/30"></div>
      <div className="absolute bottom-32 right-10 w-4 h-4 border-r border-b border-cyan-500/30"></div>


      {/* Main Content */}
      <div className="z-10 text-center max-w-5xl px-4 animate-in fade-in zoom-in duration-700">
        
        {/* Massive Typography */}
        <h1 className="font-display font-bold text-6xl md:text-8xl lg:text-9xl tracking-tighter leading-none mb-6">
          <span className="text-white block md:inline">LOCKARD</span>
          <span className="text-stroke-cyan text-transparent mx-2 md:mx-4 block md:inline relative group cursor-default">
            DESIGN
            <div className="absolute inset-0 blur-xl opacity-20 bg-cyan-500 group-hover:opacity-40 transition-opacity duration-500"></div>
          </span>
          <span className="text-white block md:inline">_CO.</span>
        </h1>

        {/* Subtitle */}
        <p className="font-sans text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Designed by <strong className="text-white">Will Lockard</strong>, we build digital flagships and performance funnels that push brands into their <span className="text-cyan-400 font-medium">future, fast</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={() => setView(PageView.BOOKING)}
            className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-display font-bold tracking-widest text-sm hover:bg-cyan-50 transition-colors duration-300 min-w-[180px]"
          >
            WORK WITH US
          </button>
          
          <button 
            onClick={() => setView(PageView.AI_LAB)}
            className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/10 text-white font-display font-bold tracking-widest text-sm hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-cyan-950/30 transition-all duration-300 min-w-[180px] group"
          >
            AI CONSULTATION
            <ArrowRight className="inline-block ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;