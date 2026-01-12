
import React, { useState, useRef } from 'react';
import { Plus, LayoutGrid, Package, ShieldCheck, Trash2, X, Phone, MessageSquare, MapPin, Calendar, Star, Upload, CloudCheck, Loader2, Image as ImageIcon, Box, Grid } from 'lucide-react';
import { Product, Order } from '../types';

interface AtelierAdminProps {
  products?: Product[];
  orders?: Order[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  eventSettings: { title: string; active: boolean };
  onUpdateEvent: (settings: { title: string; active: boolean }) => void;
}

const AtelierAdmin: React.FC<AtelierAdminProps> = ({ 
  products = [], 
  orders = [], 
  onAddProduct, 
  onDeleteProduct, 
  eventSettings, 
  onUpdateEvent 
}) => {
  const [activeTab, setActiveTab] = useState<'Inventory' | 'Orders' | 'Events'>('Inventory');
  const [showAddModal, setShowAddModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newProd, setNewProd] = useState({
    name: '',
    price: '',
    category: 'Anniversaire de Mariage',
    imageUrl: '',
    description: '',
    contents: '',
    isPack: true // Default to Pack
  });

  const categories = [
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

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProd(prev => ({ ...prev, imageUrl: reader.result as string }));
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) return;
    
    const product: Product = {
      id: `P-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      name: newProd.name,
      price: parseInt(newProd.price),
      category: newProd.category,
      images: [newProd.imageUrl || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800'],
      description: newProd.description,
      contents: newProd.contents.split(',').map(s => s.trim()),
      rating: 5.0,
      dispatchTime: 24,
      isPack: newProd.isPack
    };
    onAddProduct(product);
    setShowAddModal(false);
    setNewProd({ name: '', price: '', category: 'Anniversaire de Mariage', imageUrl: '', description: '', contents: '', isPack: true });
  };

  return (
    <div className="pt-24 sm:pt-32 px-4 sm:px-8 min-h-screen bg-[#FBFBF9] pb-32">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 sm:mb-16 gap-6 sm:gap-8">
          <div>
            <div className="flex items-center gap-3 text-green-500 mb-2">
              <CloudCheck size={16} />
              <span className="text-[8px] font-black uppercase tracking-widest">Base de données synchronisée</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif italic leading-none gold-text-gradient flex items-center gap-4">
              <ShieldCheck size={32} className="text-[#C5A059]" /> Atelier de Commande
            </h1>
            <p className="text-neutral-400 text-[9px] sm:text-[10px] tracking-[0.4em] uppercase mt-3 font-black">Gestion des Émotions & Logistique Royale</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="w-full sm:w-auto px-8 py-4 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-full flex items-center justify-center gap-3 hover:bg-[#C5A059] transition-all neon-gold-glow"
          >
            <Plus size={14} /> Nouveau Produit / Pack
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 sm:gap-12">
          <div className="lg:col-span-1 flex lg:flex-col gap-3 overflow-x-auto no-scrollbar pb-2 sm:pb-0">
            {[
              { id: 'Inventory', label: 'Inventaire', icon: <LayoutGrid size={16}/> },
              { id: 'Orders', label: 'Registre Ventes', icon: <Calendar size={16}/> },
              { id: 'Events', label: 'Promotion', icon: <Star size={16}/> }
            ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id as any)}
                className={`whitespace-nowrap flex-1 lg:w-full text-left p-4 sm:p-6 text-[9px] sm:text-[10px] font-black uppercase tracking-widest rounded-2xl border transition-all flex items-center gap-4 ${activeTab === tab.id ? 'bg-[#C5A059] border-[#C5A059] text-black shadow-xl neon-gold-glow' : 'bg-white border-gray-100 text-neutral-400 hover:border-[#C5A059]/40'}`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <div className="lg:col-span-3">
             {activeTab === 'Inventory' && (
               <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead className="bg-[#FBFBF9] border-b border-gray-100">
                        <tr>
                          <th className="p-6 text-[9px] font-black uppercase tracking-[0.3em] text-neutral-400">Détails</th>
                          <th className="p-6 text-[9px] font-black uppercase tracking-[0.3em] text-neutral-400">Type</th>
                          <th className="p-6 text-[9px] font-black uppercase tracking-[0.3em] text-neutral-400">Valeur</th>
                          <th className="p-6 text-[9px] font-black uppercase tracking-[0.3em] text-neutral-400 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50 font-light">
                        {products?.map(p => (
                          <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                            <td className="p-6 flex items-center gap-4">
                               <img src={p.images[0]} className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-cover border border-black/5" />
                               <div>
                                 <p className="font-serif italic text-base sm:text-lg text-gray-900">{p.name}</p>
                                 <p className="text-[8px] sm:text-[9px] text-[#C5A059] uppercase tracking-widest font-black">{p.category}</p>
                               </div>
                            </td>
                            <td className="p-6">
                              <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-full ${p.isPack ? 'bg-black text-[#C5A059]' : 'bg-gray-100 text-gray-500'}`}>
                                {p.isPack ? 'Pack' : 'Composant'}
                              </span>
                            </td>
                            <td className="p-6 font-serif text-gray-900 text-xs sm:text-base whitespace-nowrap">{p.price.toLocaleString()} F</td>
                            <td className="p-6 text-right">
                               <button onClick={() => onDeleteProduct(p.id)} className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"><Trash2 size={16}/></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
               </div>
             )}

             {activeTab === 'Orders' && (
               <div className="space-y-6">
                 {orders?.map(order => (
                   <div key={order.id} className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 sm:gap-8 items-start hover:border-[#C5A059] transition-all">
                     <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-4">
                          <span className="bg-black text-white text-[8px] sm:text-[9px] font-black px-3 py-1 rounded-full">{order.id}</span>
                          <span className="text-[9px] text-gray-400 uppercase tracking-widest">Événement le {order.eventDate ? new Date(order.eventDate).toLocaleDateString('fr-FR') : 'Non spécifié'} à {order.eventTime || '--:--'}</span>
                          {order.isPaid && <span className="bg-green-500/10 text-green-500 text-[8px] font-black px-2 py-0.5 rounded-full border border-green-500/20 uppercase font-sans">Payé</span>}
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-serif italic text-gray-900">{order.customerName}</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-500">
                           <div className="flex items-center gap-2"><Phone size={14} className="text-[#C5A059]"/> {order.phoneNumber}</div>
                           <div className="flex items-center gap-2"><MessageSquare size={14} className="text-[#C5A059]"/> {order.whatsappNumber}</div>
                           <div className="flex items-center gap-2 col-span-full"><MapPin size={14} className="text-[#C5A059]"/> {order.deliveryAddress}</div>
                        </div>
                     </div>
                     <div className="w-full md:w-64 bg-gray-50 p-5 rounded-2xl border border-black/5">
                        <p className="text-[8px] font-black uppercase text-gray-400 mb-3 tracking-widest text-center">Contenu du Pack</p>
                        <div className="space-y-1">
                           {order.items?.map((item, i) => (
                             <div key={i} className="text-[10px] sm:text-xs italic flex justify-between">
                               <span className="truncate pr-2">{item.name}</span>
                               <span className="font-black">{item.price.toLocaleString()}</span>
                             </div>
                           ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-black/5 flex justify-between font-serif italic text-base sm:text-lg">
                           <span>Encaissement</span>
                           <span className="text-[#C5A059]">{order.totalAmount.toLocaleString()} F</span>
                        </div>
                     </div>
                   </div>
                 ))}
               </div>
             )}

             {activeTab === 'Events' && (
               <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-100 shadow-sm max-w-2xl">
                  <h3 className="text-xl sm:text-2xl font-serif italic mb-8">Canal Publicitaire</h3>
                  <div className="space-y-8">
                     <div className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl">
                        <div>
                           <p className="font-black text-[10px] uppercase tracking-widest mb-1">Visibilité Immédiate</p>
                           <p className="text-[10px] text-gray-400 italic">Bannière dorée défilante en boutique</p>
                        </div>
                        <button 
                          onClick={() => onUpdateEvent({ ...eventSettings, active: !eventSettings.active })}
                          className={`w-14 h-8 rounded-full transition-all relative ${eventSettings.active ? 'bg-[#C5A059]' : 'bg-gray-200'}`}
                        >
                          <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow-md ${eventSettings.active ? 'left-7' : 'left-1'}`} />
                        </button>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[9px] font-black uppercase text-gray-400 tracking-[0.2em]">Message de l'événement</label>
                        <input 
                          type="text" 
                          value={eventSettings.title}
                          onChange={(e) => onUpdateEvent({ ...eventSettings, title: e.target.value })}
                          className="w-full p-4 bg-gray-50 border border-black/5 rounded-xl font-serif italic text-lg focus:outline-none focus:border-[#C5A059] transition-colors"
                        />
                     </div>
                  </div>
               </div>
             )}
          </div>
        </div>
      </div>

      {/* MODAL AJOUT PRODUIT AVEC UPLOAD PHOTO */}
      {showAddModal && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
           <form onSubmit={handleAddProduct} className="my-auto bg-white w-full max-w-2xl rounded-[2.5rem] sm:rounded-[3rem] p-8 sm:p-10 relative animate-in zoom-in-95 duration-500 border-2 border-[#C5A059] neon-gold-glow">
              <button type="button" onClick={() => setShowAddModal(false)} className="absolute top-6 right-6 text-gray-300 hover:text-black transition-colors"><X size={24}/></button>
              <h2 className="text-3xl sm:text-4xl font-serif italic mb-6">Nouvelle Création</h2>
              
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                 {/* TYPE SELECTOR */}
                 <div className="col-span-2 flex gap-4">
                    <button 
                      type="button"
                      onClick={() => setNewProd({...newProd, isPack: true})}
                      className={`flex-1 p-4 rounded-2xl border-2 flex items-center justify-center gap-3 transition-all ${newProd.isPack ? 'border-[#C5A059] bg-black text-[#C5A059] scale-[1.02]' : 'border-gray-100 text-gray-400'}`}
                    >
                      <Box size={18}/>
                      <span className="text-[10px] font-black uppercase tracking-widest">Pack Signature</span>
                    </button>
                    <button 
                      type="button"
                      onClick={() => setNewProd({...newProd, isPack: false})}
                      className={`flex-1 p-4 rounded-2xl border-2 flex items-center justify-center gap-3 transition-all ${!newProd.isPack ? 'border-[#C5A059] bg-black text-[#C5A059] scale-[1.02]' : 'border-gray-100 text-gray-400'}`}
                    >
                      <Grid size={18}/>
                      <span className="text-[10px] font-black uppercase tracking-widest">Composant Studio</span>
                    </button>
                 </div>

                 <div className="col-span-2">
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      ref={fileInputRef} 
                      onChange={handleImageUpload} 
                    />
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative aspect-video w-full rounded-3xl border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden ${newProd.imageUrl ? 'border-[#C5A059]' : 'border-gray-200 hover:border-[#C5A059] bg-gray-50'}`}
                    >
                      {isUploading ? (
                        <Loader2 className="animate-spin text-[#C5A059]" size={32} />
                      ) : newProd.imageUrl ? (
                        <>
                          <img src={newProd.imageUrl} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <span className="text-white text-[10px] font-black uppercase tracking-widest">Changer l'Image</span>
                          </div>
                        </>
                      ) : (
                        <div className="text-center p-6">
                          <Upload className="mx-auto text-gray-300 mb-3" size={32} />
                          <p className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Sélectionner ou Déposer une Photo</p>
                        </div>
                      )}
                    </div>
                 </div>

                 <div className="space-y-2 col-span-2">
                    <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Désignation</label>
                    <input required type="text" value={newProd.name} onChange={e => setNewProd({...newProd, name: e.target.value})} className="w-full p-3 sm:p-4 bg-gray-50 border-b border-black/5 rounded-t-xl outline-none focus:border-[#C5A059]" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Valeur (FCFA)</label>
                    <input required type="number" value={newProd.price} onChange={e => setNewProd({...newProd, price: e.target.value})} className="w-full p-3 sm:p-4 bg-gray-50 border-b border-black/5 outline-none focus:border-[#C5A059]" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Catégorie</label>
                    <select value={newProd.category} onChange={e => setNewProd({...newProd, category: e.target.value})} className="w-full p-3 sm:p-4 bg-gray-50 border-b border-black/5 outline-none focus:border-[#C5A059] text-sm">
                       {categories.filter(c => c !== 'Tous').map(c => <option key={c}>{c}</option>)}
                    </select>
                 </div>
                 <div className="space-y-2 col-span-2">
                    <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Composition (Séparés par virgule)</label>
                    <input type="text" value={newProd.contents} onChange={e => setNewProd({...newProd, contents: e.target.value})} placeholder="Moët, Roses, Chocolats..." className="w-full p-3 sm:p-4 bg-gray-50 border-b border-black/5 outline-none focus:border-[#C5A059] text-sm italic" />
                 </div>
                 <div className="space-y-2 col-span-2">
                    <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest">Récit de l'Émotion</label>
                    <textarea value={newProd.description} onChange={e => setNewProd({...newProd, description: e.target.value})} className="w-full p-3 sm:p-4 bg-gray-50 border-b border-black/5 rounded-b-xl outline-none focus:border-[#C5A059] h-20 resize-none text-sm italic" />
                 </div>
              </div>

              <button type="submit" className="w-full mt-8 py-5 bg-black text-white text-[9px] sm:text-[10px] font-black tracking-[0.4em] uppercase rounded-full hover:bg-[#C5A059] hover:text-black transition-all neon-gold-glow">
                 ENREGISTRER DÉFINITIVEMENT
              </button>
           </form>
        </div>
      )}

      <style>{`
        .gold-text-gradient {
            background: linear-gradient(135deg, #C5A059 0%, #E8D4A2 50%, #9C7D41 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
};

export default AtelierAdmin;
