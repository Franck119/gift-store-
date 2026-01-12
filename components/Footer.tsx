
import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#121212] text-white pt-40 pb-20">
      <div className="max-w-[1400px] mx-auto px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24 mb-32">
          <div className="flex flex-col items-start">
            <h3 className="text-2xl font-serif font-light tracking-[0.2em] text-[#C5A059] mb-10 uppercase">
              Surprise <span className="italic">Gifts</span>
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed font-light italic mb-10 max-w-xs">
              "Nous apportons la touche finale à vos moments les plus précieux grâce à l'art du cadeau raffiné."
            </p>
            <div className="flex space-x-8">
              <a href="#" className="text-gray-600 hover:text-[#C5A059] transition-all duration-500"><Instagram size={18} strokeWidth={1} /></a>
              <a href="#" className="text-gray-600 hover:text-[#C5A059] transition-all duration-500"><Facebook size={18} strokeWidth={1} /></a>
              <a href="#" className="text-gray-600 hover:text-[#C5A059] transition-all duration-500"><Twitter size={18} strokeWidth={1} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold mb-12 tracking-[0.4em] text-[#C5A059] uppercase">La Collection</h4>
            <ul className="space-y-6 text-gray-500 text-[10px] tracking-[0.3em] font-medium uppercase">
              <li><a href="#" className="hover:text-white transition-colors">Registre de Mariage</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cadeaux d'Invités</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Atelier Floral</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Paniers de Luxe</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold mb-12 tracking-[0.4em] text-[#C5A059] uppercase">L'Expérience</h4>
            <ul className="space-y-6 text-gray-500 text-[10px] tracking-[0.3em] font-medium uppercase">
              <li><a href="#" className="hover:text-white transition-colors">Notre Histoire</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Conciergerie</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Livraison & Soin</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rendez-vous Atelier</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold mb-12 tracking-[0.4em] text-[#C5A059] uppercase">Contact</h4>
            <ul className="space-y-8 text-gray-500 text-sm font-light italic">
              <li className="flex items-start space-x-4">
                <MapPin size={16} className="text-[#C5A059] shrink-0" strokeWidth={1} />
                <span>88 Heritage Boulevard, Paris, France</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone size={16} className="text-[#C5A059] shrink-0" strokeWidth={1} />
                <span>+33 1 22 33 44 55</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail size={16} className="text-[#C5A059] shrink-0" strokeWidth={1} />
                <span className="uppercase text-[9px] tracking-[0.3em] font-bold not-italic">atelier@surprisegifts.fr</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[8px] text-gray-600 tracking-[0.5em] uppercase font-bold">
          <p>© 2024 SURPRISE GIFTS ATELIER. TOUS DROITS RÉSERVÉS.</p>
          <div className="mt-8 md:mt-0 flex space-x-12 opacity-40">
            <span className="cursor-pointer hover:text-white transition-colors">VISA</span>
            <span className="cursor-pointer hover:text-white transition-colors">AMEX</span>
            <span className="cursor-pointer hover:text-white transition-colors">MASTER</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
