
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Navbar from './Navbar';
import GiftShop from './GiftShop';
import StaffFulfillment from './StaffFulfillment';
import StatusBoard from './StatusBoard';
import AtelierAdmin from './AtelierAdmin';
import Footer from './Footer';
import { PRODUCTS } from '../constants';
import { Order, Product, Review } from '../types';
import { LayoutGrid, Package, Tv, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'customer' | 'staff' | 'status' | 'admin'>('customer');
  
  // Persistence Logic
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sg_orders');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('sg_products');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  const [activeEvent, setActiveEvent] = useState<{title: string, active: boolean}>(() => {
    const saved = localStorage.getItem('sg_event');
    return saved ? JSON.parse(saved) : { title: "Ventes Privées : -20% sur la Collection Maison", active: false };
  });

  useEffect(() => {
    localStorage.setItem('sg_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sg_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('sg_event', JSON.stringify(activeEvent));
  }, [activeEvent]);

  const [cart, setCart] = useState<any[]>([]);

  const ViewSwitcher = () => (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] flex bg-black/95 backdrop-blur-3xl rounded-full p-2 border-2 border-[#C5A059] neon-gold-glow animate-neon-pulse scale-90 sm:scale-100 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
      {[
        { id: 'customer', label: 'Boutique', icon: <LayoutGrid size={16} /> },
        { id: 'staff', label: 'Atelier', icon: <Package size={16} /> },
        { id: 'status', label: 'Suivi', icon: <Tv size={16} /> },
        { id: 'admin', label: 'Admin', icon: <ShieldCheck size={16} /> }
      ].map((v) => (
        <button
          key={v.id}
          onClick={() => setCurrentView(v.id as any)}
          className={`flex items-center gap-2 px-5 sm:px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-700 ${
            currentView === v.id 
            ? 'bg-[#C5A059] text-black neon-gold-glow-intense scale-105' 
            : 'text-[#C5A059]/60 hover:text-[#C5A059] hover:neon-text-gold'
          }`}
        >
          {v.icon} <span className="hidden md:inline">{v.label}</span>
        </button>
      ))}
    </div>
  );

  const placeOrder = useCallback((orderDetails: Partial<Order>) => {
    const newOrder: Order = {
      id: `SG-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      customerName: orderDetails.customerName || 'Anonyme',
      status: 'pending',
      createdAt: Date.now(),
      items: orderDetails.items || [],
      totalAmount: orderDetails.totalAmount || 0,
      deliveryOption: orderDetails.deliveryOption || 'express',
      deliveryAddress: orderDetails.deliveryAddress,
      phoneNumber: orderDetails.phoneNumber,
      whatsappNumber: orderDetails.whatsappNumber,
      giftNote: orderDetails.giftNote,
      paymentMethod: orderDetails.paymentMethod || 'card',
      isPaid: orderDetails.isPaid || false
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
  }, []);

  const addReview = useCallback((productId: string, review: Omit<Review, 'id' | 'date'>) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const newReview: Review = {
          ...review,
          id: Math.random().toString(36).substr(2, 9),
          date: Date.now()
        };
        const updatedReviews = [newReview, ...(p.reviews || [])];
        const newRating = Number((updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length).toFixed(1));
        return { ...p, reviews: updatedReviews, rating: newRating };
      }
      return p;
    }));
  }, []);

  const updateOrderStatus = useCallback((id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  }, []);

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  useEffect(() => {
    const reveal = () => {
      document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) el.classList.add('active');
      });
    };
    window.addEventListener('scroll', reveal);
    const timer = setTimeout(reveal, 100);
    return () => {
      window.removeEventListener('scroll', reveal);
      clearTimeout(timer);
    };
  }, [currentView, products]);

  return (
    <Router>
      <div className="min-h-[100svh] bg-[#FBFBF9] flex flex-col font-sans">
        {activeEvent.active && (
          <div className="bg-[#C5A059] text-black py-2 text-center text-[10px] font-black uppercase tracking-[0.5em] neon-gold-glow relative z-[140]">
            {activeEvent.title}
          </div>
        )}
        <ViewSwitcher />
        <Navbar cartCount={cart.length} />
        
        <main className="flex-1 pb-24 sm:pb-0">
          {currentView === 'customer' && (
            <GiftShop 
              onPlaceOrder={placeOrder} 
              cart={cart} 
              setCart={setCart} 
              products={products} 
              onAddReview={addReview} 
            />
          )}
          
          
          {currentView === 'staff' && (
            <StaffFulfillment orders={orders} onUpdateStatus={updateOrderStatus} />
          )}
          
          {currentView === 'status' && (
            <StatusBoard orders={orders} />
          )}
          
          {currentView === 'admin' && (
            <AtelierAdmin 
              products={products} 
              orders={orders}
              onAddProduct={addProduct}
              onDeleteProduct={deleteProduct}
              eventSettings={activeEvent}
              onUpdateEvent={setActiveEvent}
            />
          )}
        </main>

        {currentView === 'customer' && <Footer />}
      </div>
    </Router>
  );
};

export default App;
