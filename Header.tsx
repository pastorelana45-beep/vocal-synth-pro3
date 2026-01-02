import React from 'react';
import { Music, Crown, Share2 } from 'lucide-react';

export const Header = ({ onUpgradeClick, isPro }: any) => (
  <header className="flex items-center justify-between px-8 py-6 border-b border-white/5 glass sticky top-0 z-[60]">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-[1rem] flex items-center justify-center shadow-lg shadow-purple-500/20">
        <Music className="text-white w-7 h-7" />
      </div>
      <div>
        <h1 className="text-xl font-black text-white tracking-tighter">VocalSynth<span className="text-purple-400">Pro</span></h1>
        <div className="flex items-center gap-2">
          <span className="text-[8px] text-white/30 uppercase font-black tracking-[0.3em]">Studio Workstation</span>
          {isPro && <span className="text-[8px] bg-amber-500 text-black px-1.5 py-0.5 rounded font-black uppercase">Licensed</span>}
        </div>
      </div>
    </div>
    
    <div className="flex items-center gap-3">
      {!isPro && (
        <button 
          onClick={onUpgradeClick} 
          className="px-6 py-2.5 bg-amber-500 text-black rounded-xl text-[10px] font-black uppercase tracking-widest transition-all hover:bg-white active:scale-95"
        >
          Go Pro
        </button>
      )}
      <button className="p-3 bg-white/5 border border-white/5 rounded-xl text-white/30 hover:text-white transition-all">
        <Share2 className="w-4 h-4" />
      </button>
    </div>
  </header>
);