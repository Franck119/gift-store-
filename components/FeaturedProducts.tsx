
import React from 'react';
import { Star, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../constants';

interface FeaturedProductsProps {
  onAddToCart: (product: any) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart }) => {
  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex items-center justify-between mb-12 border-b border-gray-100 pb-6">
          <h2 className="text-[11px] tracking-[0.4em] font-bold uppercase text-gray-400">
            Showing {PRODUCTS.length} Curated Listings
          </h2>
          <div className="flex items-center space-x-4 text-[11px] font-bold tracking-widest text-[#C5A059]">
            <span className="cursor-pointer hover:underline">SORT BY: NEWEST</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {PRODUCTS.map((product, idx) => (
            <div 
              key={product.id} 
              className="group border border-gray-100 hover:border-[#C5A059]/40 transition-all duration-500 bg-white reveal"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <div className="relative aspect-square overflow-hidden bg-[#FBFBF9]">
                {/* Fixed: Property 'image' does not exist on type 'Product'. Using 'images[0]' instead. */}
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 flex flex-col space-y-2">
                  <span className="bg-[#121212]/80 backdrop-blur-md text-white px-3 py-1 text-[8px] tracking-widest uppercase font-bold">
                    {product.id === 'p3' ? 'FEATURED PACK' : 'AVAILABLE'}
                  </span>
                </div>
                <button 
                  onClick={() => onAddToCart(product)}
                  className="absolute bottom-0 left-0 right-0 bg-[#C5A059] text-white py-4 text-[10px] tracking-[0.3em] font-bold uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-500"
                >
                  View Details
                </button>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[9px] text-[#C5A059] tracking-[0.2em] font-bold uppercase block mb-1">
                      {product.category}
                    </span>
                    <h3 className="text-xl font-serif font-light hover:text-[#C5A059] cursor-pointer flex items-center group/title">
                      {product.name}
                      <ArrowUpRight size={14} className="ml-2 opacity-0 group-hover/title:opacity-100 transition-opacity" />
                    </h3>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-50 pt-4 mt-4">
                  <div className="flex items-center space-x-4 text-[10px] text-gray-400 font-medium">
                    <span className="flex items-center"><Clock size={12} className="mr-1" /> 24H Ship</span>
                    <span className="flex items-center"><Star size={12} className="mr-1 fill-[#C5A059] text-[#C5A059]" /> {product.rating}</span>
                  </div>
                  <p className="text-lg font-serif italic text-black">₹{product.price.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="px-12 py-4 border border-gray-200 text-[10px] tracking-[0.4em] font-bold uppercase hover:bg-[#121212] hover:text-white transition-all">
            Load More Listings
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
