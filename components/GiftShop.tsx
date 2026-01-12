
import React, { useState, useMemo, useEffect } from 'react';
import { Search, ArrowUpRight, Heart, X, CheckCircle2, ChevronLeft, ChevronRight, Plus, PackageOpen, Sparkles, SlidersHorizontal, ShoppingCart, Phone, ArrowRight, Loader2, Smartphone, CreditCard, ShieldCheck, Wallet, Info, Calendar as CalendarIcon, Clock as ClockIcon } from 'lucide-react';
import { Product, Order, Review } from '../types';
import Hero from './Hero';
import GiftAssistant from './GiftAssistant';

interface GiftShopProps {
  onPlaceOrder: (order: Partial<Order>) => void;
  cart: any[];
  setCart: React.Dispatch<React.SetStateAction<any[]>>;
  products: Product[];
  onAddReview: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;
}

const GiftShop: React.FC<GiftShopProps> = ({ onPlaceOrder, cart, setCart, products = [], onAddReview }) => {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1); // 1: Info, 2: Paiement, 3: Succès
  const [isReserving, setIsReserving] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  
  // States for the form
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'card'>('momo');
  const [momoProvider, setMomoProvider] = useState<'orange' | 'mtn' | 'wave' | 'moov'>('orange');
  const [momoNumber, setMomoNumber] = useState('');
  
  const [isStoreOpen, setIsStoreOpen] = useState(false); // false = Packs Signatures, true = Studio
  const [activeCategory, setActiveCategory] = useState('Tous');

  const categories = [
    'Tous', 
    'Anniversaire de Mariage', 
    'Anniversaire', 
    'Événement Spécial', 
    'Demande de Pardon', 
    'Mariage', 
    'Fiançailles', 
    'Diplôme', 
    'Promotion', 
    'Déclaration d\'Amour'
  ];

  const selectedProduct = useMemo(() => {
    return products.find(p => p.id === selectedProductId) || null;
  }, [products, selectedProductId]);

  const filteredItems = useMemo(() => {
    // isStoreOpen === true -> Studio Creation (isPack: false)
    // isStoreOpen === false -> Packs Signatures (isPack: true)
    const currentBaseItems = products.filter(item => item.isPack === !isStoreOpen);
    if (activeCategory === 'Tous') return currentBaseItems;
    return currentBaseItems.filter(item => item.category === activeCategory);
  }, [isStoreOpen, activeCategory, products]);

  const handleReserveAction = async (product: Product) => {
    setIsReserving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setCart(prev => [...prev, { ...product, cartId: Math.random().toString(36) }]);
    setSelectedProductId(null);
    setCheckoutMode(true);
    setCheckoutStep(1);
    setIsReserving(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCartQuick = (product: Product) => {
    setCart([...cart, { ...product, cartId: Math.random().toString(36) }]);
  };

  const openProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setActiveImageIndex(0);
  };

  const handlePaymentSubmit = async () => {
    setIsProcessingPayment(true);
    await new Promise(resolve => setTimeout(resolve, 3500));
    
    const total = cart.reduce((acc, item) => acc + item.price, 0);
    onPlaceOrder({
      customerName: name,
      items: cart,
      totalAmount: total,
      deliveryAddress: address,
      phoneNumber: phone,
      whatsappNumber: whatsapp,
      eventDate: eventDate,
      eventTime: eventTime,
      status: 'pending',
      isPaid: true,
      paymentMethod: paymentMethod === 'momo' ? `Mobile Money (${momoProvider.toUpperCase()})` : 'Carte Bancaire'
    });
    
    setIsProcessingPayment(false);
    setCheckoutStep(3);
  };

  const resetCheckout = () => {
    setCheckoutMode(false);
    setCheckoutStep(1);
    setName('');
    setAddress('');
    setPhone('');
    setWhatsapp('');
    setEventDate('');
    setEventTime('');
    setMomoNumber('');
  };

  return (
    <div className={`transition-colors duration-1000 ${isStoreOpen ? 'bg-[#0F0F0F]' : 'bg-[#F2EBE3]'}`}>
      <Hero />
      
      {/* MODE SELECTOR */}
      <section className="px-6 sm:px-8 max-w-[1400px] mx-auto py-12 sm:py-32 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
        <div 
          onClick={() => { setIsStoreOpen(false); setActiveCategory('Tous'); }}
          className={`relative group cursor-pointer p-8 sm:p-16 rounded-[2.5rem] sm:rounded-[4rem] border transition-all duration-700 overflow-hidden ${!isStoreOpen ? 'bg-black text-white border-[#C5A059] neon-gold-glow scale-[1.02]' : 'bg-white/40 text-black border-[#C5A059]/20 hover:border-[#C5A059] hover:neon-gold-glow'}`}
        >
          <div className="relative z-10">
            <PackageOpen size={32} className={`mb-4 sm:mb-6 transition-colors ${!isStoreOpen ? 'text-[#C5A059] neon-text-gold' : 'text-gray-400'}`} />
            <h3 className="text-xl sm:text-4xl font-serif italic mb-2">Packs Signatures</h3>
            <p className="text-[9px] uppercase tracking-widest font-bold opacity-60">Prêts pour l'émotion</p>
          </div>
          {!isStoreOpen && <div className="absolute right-6 bottom-6 text-[#C5A059]"><CheckCircle2 size={24} /></div>}
        </div>

        <div 
          onClick={() => { setIsStoreOpen(true); setActiveCategory('Tous'); }}
          className={`relative group cursor-pointer p-8 sm:p-16 rounded-[2.5rem] sm:rounded-[4rem] border transition-all duration-700 overflow-hidden ${isStoreOpen ? 'bg-[#1A1A1A] text-white border-[#C5A059] neon-gold-glow scale-[1.02]' : 'bg-white/40 text-black border-[#C5A059]/20 hover:border-[#C5A059] hover:neon-gold-glow'}`}
        >
          <div className="relative z-10">
            <Sparkles size={32} className={`mb-4 sm:mb-6 transition-colors ${isStoreOpen ? 'text-[#C5A059] neon-text-gold' : 'text-gray-400'}`} />
            <h3 className="text-xl sm:text-4xl font-serif italic mb-2">Studio Création</h3>
            <p className="text-[9px] uppercase tracking-widest font-bold opacity-60">Composez votre héritage</p>
          </div>
          {isStoreOpen && <div className="absolute right-6 bottom-6 text-[#C5A059]"><CheckCircle2 size={24} /></div>}
        </div>
      </section>

      {/* STICKY HEADER */}
      <div className={`sticky top-0 z-[100] backdrop-blur-xl px-4 py-4 border-b border-[#C5A059]/10 shadow-2xl transition-colors duration-1000 ${isStoreOpen ? 'bg-[#0F0F0F]/95' : 'bg-[#F2EBE3]/95'}`}>
        <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
          <div className="flex gap-3">
            <div className={`flex-1 rounded-2xl flex items-center px-4 py-2.5 sm:py-3 border transition-colors ${isStoreOpen ? 'bg-[#1A1A1A] border-white/5 text-white' : 'bg-white border-black/5 text-black'}`}>
              <Search size={16} className="text-[#C5A059] mr-3" />
              <input type="text" placeholder="Rechercher une émotion..." className="bg-transparent text-sm focus:outline-none w-full placeholder:text-gray-500 font-light" />
            </div>
            <button onClick={() => { setCheckoutMode(true); setCheckoutStep(1); }} className={`rounded-2xl p-3 border relative transition-colors ${isStoreOpen ? 'bg-[#1A1A1A] border-[#C5A059]/30 text-white' : 'bg-white border-[#C5A059]/30 text-black'}`}>
              <ShoppingCart size={20} className={isStoreOpen ? 'text-white' : 'text-black'} />
              {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-[#C5A059] text-[10px] font-bold text-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0F0F0F]">{cart.length}</span>}
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 justify-start sm:justify-center">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl text-[8px] sm:text-[9px] font-black uppercase tracking-wider transition-all border ${
                  activeCategory === cat 
                  ? 'bg-[#C5A059] text-black border-[#C5A059] neon-gold-glow scale-[1.05]' 
                  : isStoreOpen 
                    ? 'bg-[#1A1A1A] text-gray-400 border-white/5 hover:border-[#C5A059]/50' 
                    : 'bg-white text-gray-500 border-black/5 hover:border-[#C5A059]/50 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <section className="px-4 sm:px-8 max-w-[1400px] mx-auto pb-48 relative z-20 mt-8 sm:mt-12">
        <div className="mb-12 border-b border-[#C5A059]/20 pb-8">
          <span className="text-[10px] tracking-[0.6em] text-[#C5A059] font-black uppercase mb-3 block neon-text-gold">Maison d'Émotion</span>
          <h3 className={`text-2xl sm:text-5xl font-serif italic ${isStoreOpen ? 'text-white' : 'text-gray-900'}`}>
            {activeCategory === 'Tous' ? (isStoreOpen ? "Composants d'Excellence" : "Collections Signatures") : `${activeCategory}`}
          </h3>
        </div>

        <div className="grid gap-4 sm:gap-12 grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((product, idx) => (
            <div 
              key={product.id} 
              className="group flex flex-col reveal"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div 
                className={`relative aspect-square cursor-pointer mb-3 rounded-2xl sm:rounded-[3rem] overflow-hidden transition-all duration-700 shadow-xl border-2 border-transparent group-hover:border-[#C5A059] group-hover:neon-gold-glow ${isStoreOpen ? 'bg-[#1A1A1A] border-white/5' : 'bg-white border-black/5'}`}
                onClick={() => openProduct(product)}
              >
                <img src={product.images[0]} className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110" alt={product.name} />
                <button 
                  onClick={(e) => { e.stopPropagation(); addToCartQuick(product); }}
                  className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 bg-[#C5A059] p-2.5 sm:p-4 rounded-xl shadow-2xl active:scale-90 transition-transform flex items-center justify-center neon-gold-border"
                >
                  <Plus size={16} className="text-black sm:w-5 sm:h-5" />
                </button>
              </div>

              <div className="px-1 sm:px-2">
                <span className="text-[8px] sm:text-[9px] text-[#C5A059] tracking-[0.4em] font-black uppercase mb-1 block">{product.category}</span>
                <h4 className={`text-xs sm:text-xl font-serif italic mb-2 line-clamp-1 group-hover:text-[#C5A059] transition-colors ${isStoreOpen ? 'text-white' : 'text-gray-900'}`}>{product.name}</h4>
                <p className="text-[10px] sm:text-lg font-serif italic text-[#C5A059] bg-black px-3 py-1 sm:px-5 sm:py-2 rounded-full border border-[#C5A059] neon-gold-glow shadow-sm w-fit">{product.price.toLocaleString()} FCFA</p>
              </div>
            </div>
          ))}
          {filteredItems.length === 0 && (
            <div className="col-span-full py-24 text-center">
              <p className="text-gray-400 font-serif italic text-lg">Aucun produit dans cette sélection...</p>
            </div>
          )}
        </div>
      </section>

      <GiftAssistant />

      {/* CHECKOUT FLOW */}
      {checkoutMode && (
        <div className="fixed inset-0 z-[150] bg-black overflow-y-auto px-4 py-8 sm:px-6 sm:py-24 royal-texture animate-in fade-in duration-700">
          <div className="max-w-6xl mx-auto">
            <button 
              onClick={resetCheckout} 
              className="mb-10 text-[9px] tracking-[0.5em] font-black uppercase text-[#C5A059] hover:neon-text-gold flex items-center gap-2 group"
            >
              <ChevronLeft size={16} /> RETOUR À LA BOUTIQUE
            </button>

            {checkoutStep === 1 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-start">
                <div className="space-y-10 sm:space-y-12">
                  <h2 className="text-4xl sm:text-7xl font-serif leading-none text-white">Le Registre <br /><span className="italic text-[#C5A059] neon-text-gold">Final</span></h2>
                  <div className="space-y-6 sm:space-y-8">
                    <div className="space-y-2">
                      <label className="text-[9px] tracking-[0.5em] font-black uppercase text-[#C5A059]">Identité du Destinataire</label>
                      <input type="text" placeholder="Nom complet..." value={name} onChange={e => setName(e.target.value)} className="w-full border-b border-[#C5A059]/30 py-3 sm:py-4 focus:outline-none bg-transparent font-serif italic text-xl sm:text-2xl text-white focus:border-[#C5A059] transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] tracking-[0.5em] font-black uppercase text-[#C5A059]">Lieu de l'Emotion</label>
                      <textarea placeholder="Adresse précise de livraison..." value={address} onChange={e => setAddress(e.target.value)} className="w-full border-b border-[#C5A059]/30 py-3 sm:py-4 focus:outline-none bg-transparent font-serif italic text-lg h-20 text-white resize-none focus:border-[#C5A059] transition-all" />
                    </div>
                    
                    {/* EVENT DATE AND TIME */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                      <div className="space-y-2">
                        <label className="text-[9px] tracking-[0.4em] font-bold uppercase text-gray-500 flex items-center gap-2"><CalendarIcon size={12}/> Date de l'Événement</label>
                        <input type="date" value={eventDate} onChange={e => setEventDate(e.target.value)} className="w-full bg-transparent border-b border-[#C5A059]/30 py-3 text-white font-serif italic focus:border-[#C5A059] outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] tracking-[0.4em] font-bold uppercase text-gray-500 flex items-center gap-2"><ClockIcon size={12}/> Heure Souhaitée</label>
                        <input type="time" value={eventTime} onChange={e => setEventTime(e.target.value)} className="w-full bg-transparent border-b border-[#C5A059]/30 py-3 text-white font-serif italic focus:border-[#C5A059] outline-none" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                      <div className="space-y-2">
                        <label className="text-[9px] tracking-[0.4em] font-bold uppercase text-gray-500">Contact Téléphonique</label>
                        <input type="tel" placeholder="Ex: 07 00 00 00 00" value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-transparent border-b border-[#C5A059]/30 py-3 text-white font-serif italic focus:border-[#C5A059] outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] tracking-[0.4em] font-bold uppercase text-gray-500">Numéro WhatsApp (Suivi)</label>
                        <input type="tel" placeholder="Ex: 01 00 00 00 00" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} className="w-full bg-transparent border-b border-[#C5A059]/30 py-3 text-white font-serif italic focus:border-[#C5A059] outline-none" />
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setCheckoutStep(2)}
                      disabled={!name || !address || !phone || !eventDate}
                      className="w-full py-5 sm:py-6 bg-[#C5A059] text-black text-[10px] font-black tracking-[0.5em] uppercase rounded-full hover:bg-white transition-all disabled:opacity-20 flex items-center justify-center gap-3 shadow-2xl"
                    >
                      PASSER AU PAIEMENT SÉCURISÉ <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
                <div className="bg-[#1A1A1A] p-8 sm:p-10 rounded-[2.5rem] sm:rounded-[3rem] border-2 border-[#C5A059]/30">
                  <h3 className="text-[10px] tracking-[0.5em] font-bold uppercase text-[#C5A059] text-center mb-6 sm:mb-8">RÉSUMÉ DE PRESTIGE</h3>
                  <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center italic text-white/70 border-b border-white/5 pb-2">
                        <span className="text-xs sm:text-sm">{item.name}</span>
                        <span className="text-[#C5A059] font-medium text-xs whitespace-nowrap">{item.price.toLocaleString()} F</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-6 border-t border-white/10 flex justify-between items-baseline">
                    <span className="text-[10px] font-black uppercase text-[#C5A059]">Total Global</span>
                    <span className="text-2xl sm:text-4xl font-serif italic text-[#C5A059] neon-text-gold">{cart.reduce((a,b)=>a+b.price,0).toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>
            )}

            {checkoutStep === 2 && (
              <div className="max-w-2xl mx-auto bg-[#111] p-8 sm:p-20 rounded-[3rem] sm:rounded-[4rem] border-2 border-[#C5A059] neon-gold-glow-intense relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#C5A059] via-yellow-200 to-[#C5A059]"></div>
                
                <div className="flex justify-between items-center mb-10 sm:mb-12">
                   <h2 className="text-2xl sm:text-5xl font-serif italic text-white">Validation d'Achat</h2>
                   <ShieldCheck className="text-[#C5A059] w-8 h-8 sm:w-12 sm:h-12" />
                </div>

                <div className="flex gap-3 sm:gap-4 mb-10">
                   <button onClick={() => setPaymentMethod('momo')} className={`flex-1 p-4 sm:p-6 rounded-2xl border transition-all flex flex-col items-center gap-2 sm:gap-3 ${paymentMethod === 'momo' ? 'border-[#C5A059] bg-[#C5A059]/10 text-[#C5A059]' : 'border-white/10 text-gray-500'}`}>
                      <Smartphone size={24} />
                      <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-center leading-tight">Mobile Money</span>
                   </button>
                   <button onClick={() => setPaymentMethod('card')} className={`flex-1 p-4 sm:p-6 rounded-2xl border transition-all flex flex-col items-center gap-2 sm:gap-3 ${paymentMethod === 'card' ? 'border-[#C5A059] bg-[#C5A059]/10 text-[#C5A059]' : 'border-white/10 text-gray-500'}`}>
                      <CreditCard size={24} />
                      <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-center leading-tight">Carte Bancaire</span>
                   </button>
                </div>

                {paymentMethod === 'momo' && (
                  <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-top-4">
                     <div className="grid grid-cols-4 gap-2 sm:gap-3">
                        {['orange', 'mtn', 'wave', 'moov'].map(op => (
                          <button 
                            key={op}
                            onClick={() => setMomoProvider(op as any)}
                            className={`p-3 sm:p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${momoProvider === op ? 'border-[#C5A059] bg-white text-black' : 'border-white/10 grayscale opacity-40 hover:opacity-100 hover:grayscale-0'}`}
                          >
                            <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full ${op === 'orange' ? 'bg-orange-500' : op === 'mtn' ? 'bg-yellow-400' : op === 'wave' ? 'bg-blue-400' : 'bg-red-600'}`}></div>
                            <span className="text-[7px] sm:text-[8px] font-black uppercase">{op}</span>
                          </button>
                        ))}
                     </div>
                     <div className="space-y-3">
                        <label className="text-[9px] tracking-widest font-black uppercase text-gray-500 flex items-center gap-2">
                          <Info size={10} /> Numéro {momoProvider.toUpperCase()} de l'Acheteur
                        </label>
                        <input 
                          type="tel" 
                          placeholder="Ex: 07 12 34 56 78" 
                          value={momoNumber}
                          onChange={e => setMomoNumber(e.target.value)}
                          className="w-full bg-[#1A1A1A] border border-white/10 p-4 sm:p-5 rounded-2xl text-xl sm:text-2xl font-serif text-white focus:border-[#C5A059] outline-none transition-all"
                        />
                     </div>
                     <div className="p-4 sm:p-6 bg-[#C5A059]/5 border border-[#C5A059]/20 rounded-2xl">
                        <p className="text-[10px] sm:text-xs italic text-gray-400 leading-relaxed text-center">
                          Une demande de confirmation sera envoyée sur votre mobile. Assurez-vous d'avoir le solde de <strong>{cart.reduce((a,b)=>a+b.price,0).toLocaleString()} FCFA</strong> disponible.
                        </p>
                     </div>
                  </div>
                )}

                <button 
                  onClick={handlePaymentSubmit}
                  disabled={isProcessingPayment || (paymentMethod === 'momo' && !momoNumber)}
                  className="w-full mt-10 sm:mt-12 py-6 sm:py-7 bg-[#C5A059] text-black text-[10px] sm:text-[11px] font-black tracking-[0.5em] uppercase rounded-full shadow-[0_20px_40px_rgba(197,160,89,0.3)] hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-20 flex items-center justify-center gap-4"
                >
                  {isProcessingPayment ? (
                    <><Loader2 className="animate-spin" size={20} /> VALIDATION...</>
                  ) : (
                    <>PAYER MAINTENANT <Wallet size={18} /></>
                  )}
                </button>
              </div>
            )}

            {checkoutStep === 3 && (
              <div className="max-w-2xl mx-auto text-center py-16 sm:py-24 animate-in zoom-in-95 duration-1000">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-[#C5A059] rounded-full flex items-center justify-center mx-auto mb-8 sm:mb-10 neon-gold-glow-intense">
                  <CheckCircle2 size={50} className="text-black sm:w-16 sm:h-16" />
                </div>
                <h2 className="text-4xl sm:text-7xl font-serif italic text-white mb-6">Merci, {name.split(' ')[0]}</h2>
                <p className="text-gray-400 text-lg sm:text-xl font-light italic mb-10 sm:mb-12 leading-relaxed">L'artisanat du luxe a débuté. Votre commande pour le {new Date(eventDate).toLocaleDateString('fr-FR')} est entrée dans notre atelier de prestige.</p>
                <button 
                  onClick={resetCheckout}
                  className="px-10 py-5 sm:px-12 sm:py-5 border border-[#C5A059] text-[#C5A059] rounded-full text-[10px] font-black uppercase tracking-[0.4em] hover:bg-[#C5A059] hover:text-black transition-all"
                >
                  RETOUR À L'ACCUEIL
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL PRODUIT */}
      {selectedProduct && !checkoutMode && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/98 backdrop-blur-3xl p-3 sm:p-10 overflow-y-auto">
          <div className="w-full max-w-7xl bg-[#FDFCFB] flex flex-col lg:flex-row rounded-[2.5rem] sm:rounded-[5rem] animate-in zoom-in-95 duration-1000 relative max-h-[96vh] sm:max-h-[94vh] shadow-2xl border-2 sm:border-4 border-[#C5A059] neon-gold-glow overflow-hidden">
             
             {/* Galerie */}
             <div className="lg:w-[50%] relative flex flex-col bg-gray-50 border-b lg:border-r border-[#C5A059]/20 h-[40vh] sm:h-[50vh] lg:h-full overflow-hidden shrink-0 group">
                <div className="relative w-full h-full">
                  <img src={selectedProduct.images[activeImageIndex]} className="w-full h-full object-cover transition-opacity duration-500" key={activeImageIndex} alt={selectedProduct.name} />
                  {selectedProduct.images.length > 1 && (
                    <>
                      <button onClick={(e) => { e.stopPropagation(); setActiveImageIndex((prev) => (prev - 1 + selectedProduct.images.length) % selectedProduct.images.length); }} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-md p-3 rounded-full text-white/80 hover:bg-[#C5A059] hover:text-black transition-all opacity-0 group-hover:opacity-100"><ChevronLeft size={20}/></button>
                      <button onClick={(e) => { e.stopPropagation(); setActiveImageIndex((prev) => (prev + 1) % selectedProduct.images.length); }} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 backdrop-blur-md p-3 rounded-full text-white/80 hover:bg-[#C5A059] hover:text-black transition-all opacity-0 group-hover:opacity-100"><ChevronRight size={20}/></button>
                    </>
                  )}
                </div>
                <button onClick={() => setSelectedProductId(null)} className="absolute top-4 right-4 text-[#C5A059] bg-black/50 p-2.5 rounded-full lg:hidden z-10"><X size={18} /></button>
             </div>

             {/* Détails */}
             <div className="lg:w-[50%] p-6 sm:p-20 overflow-y-auto flex flex-col bg-transparent custom-scrollbar">
               <button onClick={() => setSelectedProductId(null)} className="absolute top-10 right-10 text-[#C5A059] hover:scale-110 transition-transform hidden lg:block"><X size={32} strokeWidth={1} /></button>
               <span className="text-[9px] tracking-[0.7em] text-[#C5A059] font-black uppercase mb-3 neon-text-gold">{selectedProduct.category}</span>
               <h2 className="text-2xl sm:text-6xl font-serif italic mb-6 sm:mb-8 text-gray-900 leading-tight">{selectedProduct.name}</h2>
               
               <div className="relative py-6 px-6 sm:py-8 sm:px-8 mb-8 bg-white rounded-2xl sm:rounded-3xl border-2 border-[#C5A059]/10 shadow-sm">
                 <p className="text-gray-600 font-light italic text-sm sm:text-lg leading-relaxed">"{selectedProduct.description}"</p>
               </div>

               <button 
                disabled={isReserving}
                onClick={() => handleReserveAction(selectedProduct)}
                className={`w-full py-5 sm:py-7 text-black text-[10px] sm:text-[11px] font-black tracking-[0.5em] uppercase transition-all rounded-full shadow-2xl flex items-center justify-center gap-4 active:scale-95 border-2 border-black ${isReserving ? 'bg-[#C5A059] cursor-wait' : 'bg-[#C5A059] hover:bg-black hover:text-[#C5A059] neon-gold-glow-intense'}`}
               >
                 {isReserving ? (
                   <><Loader2 className="animate-spin" size={20} /> PRÉPARATION...</>
                 ) : (
                   <>{isStoreOpen ? "AJOUTER À MA CRÉATION" : "SÉLECTIONNER CE PACK"} — {selectedProduct.price.toLocaleString()} FCFA <ArrowRight size={18} /></>
                 )}
               </button>

               <div className="mt-10 sm:mt-16 space-y-6">
                 <h4 className="text-[9px] tracking-[0.5em] font-black uppercase text-gray-400">Composition du Prestige</h4>
                 <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                   {selectedProduct.contents.map(c => (
                     <li key={c} className="text-xs sm:text-sm italic text-gray-700 flex items-center gap-3 bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#C5A059]/10">
                       <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059] neon-gold-glow" /> {c}
                     </li>
                   ))}
                 </ul>
               </div>
             </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #C5A059; border-radius: 10px; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default GiftShop;
