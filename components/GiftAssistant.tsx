
import React, { useState } from 'react';
import { Loader2, Heart, Sparkles, Quote } from 'lucide-react';
import { getGiftRecommendations } from '../services/gemini';

const GiftAssistant: React.FC = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ recommendations: any[], message: string } | null>(null);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setIsLoading(true);
    const data = await getGiftRecommendations(input + ". Contexte: Cadeaux de luxe haute couture.");
    setResult(data);
    setIsLoading(false);
  };

  return (
    <section className="py-40 sm:py-60 bg-[#121212] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/black-paper.png')]"></div>
      </div>

      <div className="max-w-5xl mx-auto px-8 reveal relative z-10 text-center">
        <div className="mb-24">
          <span className="text-[10px] tracking-[0.8em] text-[#C5A059] font-bold uppercase mb-12 block">Le Service de Conciergerie</span>
          <h2 className="text-4xl sm:text-7xl font-serif font-extralight text-white mb-10 italic leading-tight">
            Souhaitez-vous <br /> <span className="text-[#C5A059]">un Conseil ?</span>
          </h2>
          <p className="text-gray-500 font-light tracking-[0.1em] italic max-w-2xl mx-auto text-lg sm:text-xl">
            Décrivez la personne, l'histoire ou l'occasion, et laissez notre intelligence créative composer pour vous la sélection parfaite.
          </p>
        </div>

        <form onSubmit={handleAsk} className="relative group mb-32 max-w-3xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Racontez-nous un souvenir, une préférence..."
            className="w-full bg-transparent border-b border-white/10 py-8 text-2xl sm:text-4xl font-serif italic text-center text-white focus:outline-none focus:border-[#C5A059] transition-all duration-700 placeholder:text-gray-800"
          />
          <button
            disabled={isLoading}
            className="mt-12 text-[#C5A059] hover:text-white transition-all duration-500 disabled:opacity-30 group"
          >
            {isLoading ? <Loader2 size={32} className="animate-spin mx-auto" /> : (
              <div className="flex flex-col items-center gap-4">
                 <Heart size={32} strokeWidth={1} className="group-hover:scale-125 transition-transform" />
                 <span className="text-[9px] font-black uppercase tracking-[0.4em]">Solliciter l'Atelier</span>
              </div>
            )}
          </button>
        </form>

        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-20 duration-1000">
            <div className="bg-white p-12 sm:p-24 shadow-[0_60px_120px_rgba(0,0,0,0.4)] relative overflow-hidden text-left border-t-4 border-[#C5A059]">
               <Quote className="text-[#C5A059]/10 absolute -top-10 -right-10 w-60 h-60 rotate-12" />
               <p className="text-2xl sm:text-4xl font-serif italic text-gray-800 mb-20 leading-relaxed text-center">
                 "{result.message}"
               </p>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                {result.recommendations.map((rec: any, idx: number) => (
                  <div key={idx} className="group">
                    <div className="w-12 h-px bg-[#C5A059] mb-8 group-hover:w-full transition-all duration-700"></div>
                    <h4 className="text-xl font-serif mb-3 text-black group-hover:italic transition-all">{rec.title}</h4>
                    <p className="text-[9px] tracking-[0.3em] uppercase font-black text-[#C5A059] mb-6">{rec.category}</p>
                    <p className="text-sm text-gray-400 leading-loose font-light italic">{rec.reason}</p>
                  </div>
                ))}
               </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GiftAssistant;