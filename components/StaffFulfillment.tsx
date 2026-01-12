
import React from 'react';
import { Package, MapPin, CheckCircle, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import { Order } from '../types';

interface StaffFulfillmentProps {
  orders: Order[];
  onUpdateStatus: (id: string, status: Order['status']) => void;
}

const StaffFulfillment: React.FC<StaffFulfillmentProps> = ({ orders, onUpdateStatus }) => {
  const activeOrders = orders.filter(o => o.status !== 'shipped');

  return (
    <div className="min-h-screen bg-[#121212] text-white pt-24 sm:pt-32 px-6 sm:px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 sm:mb-16 border-b border-white/5 pb-8 sm:pb-12 gap-6">
          <div>
            <span className="text-[9px] sm:text-[10px] tracking-[0.5em] text-[#C5A059] font-bold uppercase mb-3 sm:mb-4 block">Logistique de l'Atelier</span>
            <h1 className="text-3xl sm:text-4xl font-serif italic leading-none">Assemblage & Expédition</h1>
          </div>
          <div className="text-[10px] sm:text-[11px] tracking-[0.3em] font-bold uppercase text-neutral-500 bg-white/5 px-4 py-2 rounded-full">
            {activeOrders.length} Commissions actives
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
          {activeOrders.map(order => (
            <div key={order.id} className={`bg-[#1a1a1a] rounded-sm border transition-all duration-500 flex flex-col ${order.status === 'packing' ? 'border-[#C5A059] shadow-[0_0_40px_rgba(197,160,89,0.1)]' : 'border-white/5 shadow-lg'}`}>
              <div className="p-6 sm:p-8 border-b border-white/5 flex justify-between items-start">
                <div>
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] bg-[#C5A059] text-black px-2 py-0.5 mb-3 block w-fit">{order.id}</span>
                  <h3 className="text-xl sm:text-2xl font-serif italic leading-tight">{order.customerName}</h3>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[8px] text-neutral-600 font-black uppercase tracking-widest">Écoulé</span>
                  <div className="flex items-center gap-1.5 font-mono text-[#C5A059] font-bold text-lg">
                    <Clock size={12} className="opacity-50"/>
                    {Math.floor((Date.now() - order.createdAt) / 60000)}m
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 space-y-6">
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-start text-sm font-light italic text-neutral-400 group">
                      <span className="group-hover:text-white transition-colors">{item.name}</span>
                      <span className="text-[8px] uppercase tracking-tighter text-neutral-600 mt-1 whitespace-nowrap ml-4">En Attente</span>
                    </div>
                  ))}
                </div>

                {order.giftNote && (
                  <div className="p-4 bg-white/5 rounded-sm border-l-2 border-[#C5A059]/40 italic text-xs text-[#C5A059]/90 leading-relaxed">
                    <MessageSquare size={14} className="inline mr-2 opacity-50 mb-1" />
                    "{order.giftNote}"
                  </div>
                )}

                <div className="flex items-center gap-2 text-[9px] text-neutral-500 font-bold uppercase tracking-[0.2em] pt-4 border-t border-white/5">
                  <MapPin size={10} className="text-[#C5A059] opacity-70" /> 
                  <span className="truncate">{order.deliveryAddress || 'Retrait Comptoir'}</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <button 
                  onClick={() => onUpdateStatus(order.id, order.status === 'pending' ? 'packing' : 'ready')}
                  className={`w-full py-5 rounded-full text-[10px] font-black uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-3 active:scale-95 ${
                    order.status === 'pending' ? 'bg-white text-black hover:bg-[#C5A059]' : 'bg-[#C5A059] text-black shadow-xl hover:brightness-110'
                  }`}
                >
                  {order.status === 'pending' ? <><Package size={14}/> Lancer Prépa</> : <><CheckCircle size={14}/> Marquer Prêt</>}
                  <ArrowRight size={12} className="opacity-50"/>
                </button>
              </div>
            </div>
          ))}

          {activeOrders.length === 0 && (
            <div className="col-span-full py-32 sm:py-40 text-center opacity-10">
              <Package size={48} className="mx-auto mb-6" />
              <p className="italic font-serif text-2xl sm:text-3xl">Atelier en sommeil...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffFulfillment;
