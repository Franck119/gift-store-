
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[100svh] flex items-center justify-center overflow-hidden bg-black">
      {/* Fond Cinématique */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&q=80&w=1920" 
          alt="L'Atelier Cadeaux" 
          className="w-full h-full object-cover opacity-50 scale-100 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-transparent"></div>
        
        {/* LA DÉGRADATION (Fusion avec le fond Beige Royal) */}
        <div className="absolute bottom-0 left-0 w-full h-[35vh] bg-gradient-to-t from-[#F2EBE3] via-[#F2EBE3]/95 to-transparent z-10"></div>
      </div>

      <div className="relative z-20 text-center px-6 w-full max-w-6xl">
        <div className="reveal active flex flex-col items-center">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-px bg-[#C5A059]/50"></div>
            <span className="text-[10px] sm:text-[12px] tracking-[0.7em] text-[#C5A059] font-black uppercase drop-shadow-lg">
              Atelier de Luxe • Paris
            </span>
            <div className="w-16 h-px bg-[#C5A059]/50"></div>
          </div>
          
          <h1 className="text-white text-6xl sm:text-8xl md:text-9xl font-serif mb-16 leading-[1] font-extralight tracking-tighter drop-shadow-2xl">
            L'Éclat du <br /> 
            <span className="italic font-normal text-[#C5A059]">Cadeau Parfait</span>
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-10 w-full max-w-xl">
            <button 
              className="group relative w-full sm:w-auto text-[11px] tracking-[0.5em] font-black text-white uppercase px-14 py-6 overflow-hidden transition-all duration-1000"
              onClick={() => window.scrollTo({ top: window.innerHeight - 50, behavior: 'smooth' })}
            >
              <span className="relative z-10">DÉCOUVRIR LES PACKS</span>
              <div className="absolute inset-0 border border-white/20 rounded-full group-hover:border-[#C5A059] transition-colors duration-700"></div>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </button>
            
            <button 
              className="w-full sm:w-auto text-[11px] tracking-[0.5em] font-black text-[#C5A059] uppercase px-14 py-6 rounded-full border border-[#C5A059]/40 hover:bg-[#C5A059] hover:text-black transition-all duration-1000 backdrop-blur-md shadow-[0_0_30px_rgba(197,160,89,0.2)]"
            >
              VOTRE REGISTRE
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1.05); }
          100% { transform: scale(1.25); }
        }
        .animate-ken-burns {
          animation: ken-burns 40s ease-in-out infinite alternate;
        }
      `}</style>
    </section>
  );
};

export default Hero;