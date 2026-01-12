
import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const phoneNumber = "2250700000000"; // Remplacez par votre numéro réel
  const message = encodeURIComponent("Bonjour Surprise Gifts, j'aimerais avoir plus d'informations sur vos packs de luxe.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-32 right-6 sm:bottom-10 sm:right-10 z-[200] group flex items-center justify-center"
      aria-label="Contactez-nous sur WhatsApp"
    >
      {/* Tooltip élégant */}
      <span className="absolute right-full mr-4 px-4 py-2 bg-black/90 backdrop-blur-md text-[#C5A059] text-[10px] font-black uppercase tracking-widest rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap border border-[#C5A059]/30 pointer-events-none translate-x-4 group-hover:translate-x-0">
        Contactez l'Atelier
      </span>

      {/* Bouton avec effet de pulsation dorée */}
      <div className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-black rounded-full border-2 border-[#C5A059] shadow-[0_0_20px_rgba(197,160,89,0.4)] transition-transform duration-500 group-hover:scale-110 active:scale-95 animate-neon-pulse">
        <MessageCircle size={28} className="text-[#C5A059]" />
        
        {/* Badge de notification discret */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-[#C5A059]"></span>
        </span>
      </div>
    </a>
  );
};

export default WhatsAppButton;
