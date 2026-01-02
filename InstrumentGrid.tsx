import React, { useState, useMemo } from 'react';
import { INSTRUMENTS } from './constants';
import { Layers, Crown, Music } from 'lucide-react';

export const InstrumentGrid = ({ selectedId, onSelect }: any) => {
  const [activeCat, setActiveCat] = useState('All');
  
  const categories = useMemo(() => ['All', ...new Set(INSTRUMENTS.map(i => i.category))], []);
  
  const filtered = useMemo(() => 
    activeCat === 'All' ? INSTRUMENTS : INSTRUMENTS.filter(i => i.category === activeCat)
  , [activeCat]);

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${activeCat === cat ? 'bg-purple-600 border-purple-500 text-white' : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {filtered.map(inst => (
          <button 
            key={inst.id} 
            onClick={() => onSelect(inst.id)} 
            className={`p-6 rounded-[2.5rem] border flex flex-col items-center gap-4 transition-all relative group ${selectedId === inst.id ? 'bg-purple-600/10 border-purple-500/50 shadow-2xl' : 'bg-zinc-900 border-white/5 hover:border-white/10'}`}
          >
            {inst.isPro && <Crown className="absolute top-4 left-6 w-3 h-3 text-amber-500" />}
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-110 ${selectedId === inst.id ? inst.color : 'bg-zinc-800'}`}>
              <Music className="w-6 h-6 text-white" />
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black uppercase tracking-tighter truncate w-24">{inst.name}</p>
              <p className="text-[8px] opacity-30 font-bold uppercase tracking-widest mt-1">{inst.category}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};