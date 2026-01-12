
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-[120] transition-all duration-700 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md py-4' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-[1400px] mx-auto px-8 sm:px-12">
        <div className="flex justify-between items-center">
          {/* Nav Gauche */}
          <div className="hidden lg:flex items-center space-x-12">
            <Link to="/" className={`text-[10px] tracking-[0.4em] font-light transition-all hover:text-[#C5A059] ${isScrolled ? 'text-gray-600' : 'text-white/80'}`}>L'ATELIER</Link>
            <Link to="/" className={`text-[10px] tracking-[0.4em] font-light transition-all hover:text-[#C5A059] ${isScrolled ? 'text-gray-600' : 'text-white/80'}`}>REGISTRE</Link>
          </div>

          {/* Logo */}
          <Link to="/" className="flex flex-col items-center group">
            <span className={`text-2xl sm:text-3xl font-serif font-light tracking-[0.2em] transition-all duration-500 ${isScrolled ? 'text-black' : 'text-white'}`}>
              SURPRISE <span className="italic">Gifts</span>
            </span>
            <div className={`h-[1px] transition-all duration-700 bg-[#C5A059] mt-1 ${isScrolled ? 'w-16' : 'w-0 group-hover:w-16'}`}></div>
          </Link>

          {/* Nav Droite */}
          <div className="flex items-center space-x-8">
            <div className="hidden lg:flex items-center space-x-12">
              <Link to="/" className={`text-[10px] tracking-[0.4em] font-light transition-all hover:text-[#C5A059] ${isScrolled ? 'text-gray-600' : 'text-white/80'}`}>HISTOIRE</Link>
              <Link to="/" className={`text-[10px] tracking-[0.4em] font-light transition-all hover:text-[#C5A059] ${isScrolled ? 'text-gray-600' : 'text-white/80'}`}>CONCIERGE</Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className={`p-1 relative transition-colors ${isScrolled ? 'text-black' : 'text-white'}`}>
                <ShoppingCart size={18} strokeWidth={1} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#C5A059] text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
              <button onClick={() => setIsMobileMenuOpen(true)} className={`lg:hidden p-1 ${isScrolled ? 'text-black' : 'text-white'}`}>
                <Menu size={20} strokeWidth={1} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[200] flex flex-col items-center justify-center space-y-12 animate-in fade-in duration-500">
          <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-10 right-10">
            <X size={32} strokeWidth={1} />
          </button>
          <Link to="/" className="text-4xl font-serif italic" onClick={() => setIsMobileMenuOpen(false)}>Accueil</Link>
          <Link to="/" className="text-4xl font-serif italic" onClick={() => setIsMobileMenuOpen(false)}>Le Registre</Link>
          <Link to="/" className="text-4xl font-serif italic" onClick={() => setIsMobileMenuOpen(false)}>L'Atelier</Link>
          <Link to="/" className="text-4xl font-serif italic" onClick={() => setIsMobileMenuOpen(false)}>Conciergerie</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
