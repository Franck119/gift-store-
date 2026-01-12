
import React from 'react';
import { Sparkles, Package, Clock, ShoppingBag } from 'lucide-react';
import { Order } from '../types';

interface StatusBoardProps {
  orders: Order[];
}

const StatusBoard: React.FC<StatusBoardProps> = ({ orders }) => {
  const assembling = orders.filter(o => o.status === 'packing');
  const ready = orders.filter(o => o.status === 'ready');

  return (
    <div className="min-h-screen bg-black text-white pt-24 sm:pt-32 flex flex-col h-screen overflow-hidden">
      {/* Header Board */}
      <div className="p-8 sm:p-12 border-b border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-end bg-[#080808] gap-4">
        <div>
          <div className="flex items-center gap-3 text-[#C5A059] mb-4">
            <Sparkles size={16} />
            <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.8em] font-black uppercase whitespace-nowrap">Surprise Gifts Live Tracker</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif italic tracking-tighter uppercase leading-none">Le Rythme des Cadeaux</h1>
        </div>
        <div className="text-2xl sm:text-4xl font-light text-neutral-600 font-mono tracking-tighter border-l sm:border-l-0 pl-4 sm:pl-0 border-[#C5A059]/20">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      <div className="flex-1 flex flex-col sm:flex-row overflow-hidden">
        {/* Section Assemblage - Prioritaire sur mobile */}
        <div className="flex-1 p-8 sm:p-16 bg-[#080808] overflow-y-auto no-scrollbar border-b sm:border-b-0 sm:border-r border-white/5">
          <h2 className="text-xl sm:text-2xl font-serif italic text-neutral-500 mb-8 sm:mb-12 uppercase tracking-[0.3em] sm:tracking-[0.4em]">En Assemblage Final</h2>
          <div className="space-y-12 sm:space-y-16">
            {assembling.map(order => (
              <div key={order.id} className="animate-in slide-in-from-left duration-1000">
                <span className="text-[9px] font-black text-[#C5A059] tracking-widest border border-[#C5A059]/20 px-3 py-1 rounded-full mb-4 sm:mb-6 block w-fit">{order.id}</span>
                <span className="text-4xl sm:text-6xl font-serif italic text-neutral-200 block mb-3 sm:mb-4">{order.customerName}</span>
                <div className="flex flex-wrap items-center gap-3 text-[8px] sm:text-[9px] uppercase tracking-[0.3em] sm:tracking-[0.5em] text-neutral-600 font-bold">
                  <span className="whitespace-nowrap">Emballé à l'Atelier</span>
                  <span className="w-1 h-1 bg-neutral-800 rounded-full" />
                  <span className="flex items-center gap-1.5 text-[#C5A059]/60"><Clock size={10}/> ~20m</span>
                </div>
              </div>
            ))}
            {assembling.length === 0 && <div className="text-neutral-800 italic text-lg sm:text-xl">Le calme de l'artisan...</div>}
          </div>
        </div>

        {/* Section Prêt - Plus voyante sur mobile */}
        <div className="flex-1 p-8 sm:p-16 bg-white/[0.01] overflow-y-auto no-scrollbar">
          <h2 className="text-xl sm:text-2xl font-serif italic text-[#C5A059] mb-8 sm:mb-12 uppercase tracking-[0.3em] sm:tracking-[0.4em]">Prêts pour Retrait</h2>
          <div className="flex flex-col gap-6 sm:gap-10">
            {ready.map(order => (
              <div key={order.id} className="p-8 sm:p-12 bg-[#C5A059] text-black rounded-sm flex justify-between items-center animate-in zoom-in duration-500 shadow-xl">
                <div>
                  <span className="text-black/60 font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mb-2 block">{order.id}</span>
                  <span className="text-4xl sm:text-6xl font-serif italic leading-none">{order.customerName}</span>
                </div>
                <div className="p-3 sm:p-4 bg-black/10 rounded-full shrink-0 ml-4">
                  <ShoppingBag size={24} className="sm:w-8 sm:h-8" />
                </div>
              </div>
            ))}
            {ready.length === 0 && <div className="text-neutral-800 italic text-lg sm:text-xl">En attente de finalisation...</div>}
          </div>
        </div>
      </div>

      {/* Marquee Footer */}
      <div className="bg-[#111] py-4 sm:py-6 border-t border-white/5 overflow-hidden">
        <div className="flex gap-40 animate-marquee whitespace-nowrap items-center italic text-[#C5A059] text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.4em] sm:tracking-[0.6em]">
          <span>Offrir est le langage silencieux de l'amour • Créé dans notre atelier parisien • Livré avec grâce • Rejoignez le cercle pour des aperçus exclusifs • Vivez l'expérience SG</span>
          <span>Offrir est le langage silencieux de l'amour • Créé dans notre atelier parisien • Livré avec grâce • Rejoignez le cercle pour des aperçus exclusifs • Vivez l'expérience SG</span>
        </div>
      </div>
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 40s linear infinite; }
      `}</style>
    </div>
  );
};

export default StatusBoard;
