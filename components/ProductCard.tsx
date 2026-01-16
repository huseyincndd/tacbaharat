'use client';

import React, { useState } from 'react';
import { Check, ShoppingBag, Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'list';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'grid' }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAdding) return;
    
    setIsAdding(true);
    
    // Simulate API/Adding delay for UX
    setTimeout(() => {
      addToCart(product);
      setShowSuccess(true);
      setIsAdding(false);
      
      // Remove success message after delay
      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    }, 400);
  };

  // GRID VIEW (Default)
  if (variant === 'grid') {
    return (
      <div className="group relative bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-brand-red/30 transition-all duration-300 shadow-sm hover:shadow-lg flex flex-col h-full">
        
        {/* Top Badges */}
        <div className="absolute top-2 left-2 z-20 flex flex-col gap-1 pointer-events-none">
          {product.isNew && (
              <span className="bg-brand-red text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:py-1 uppercase tracking-widest rounded-sm shadow-sm">Yeni</span>
          )}
          {product.isBestSeller && (
              <span className="bg-brand-gold text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:py-1 uppercase tracking-widest rounded-sm shadow-sm">Favori</span>
          )}
        </div>

        {/* Image Section - Responsive Height */}
        <div className="relative aspect-square sm:h-[280px] w-full bg-[#F9F5F0] overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center p-0 transition-transform duration-700 ease-in-out group-hover:scale-105">
             <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Success Overlay */}
          <div className={`absolute inset-0 bg-brand-red/90 backdrop-blur-[1px] z-30 flex flex-col items-center justify-center text-white transition-opacity duration-300 ${showSuccess ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
             <div className={`w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-lg transition-transform duration-300 ${showSuccess ? 'scale-100' : 'scale-0'}`}>
                <Check className="w-5 h-5 text-brand-red" />
             </div>
             <span className="font-serif font-bold tracking-wide text-sm">Eklendi</span>
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col flex-grow p-3 sm:p-5 text-center bg-white relative">
          
          <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-400 font-medium mb-1 block truncate">
            {product.category}
          </span>
          
          <h3 className="font-serif text-sm sm:text-lg font-medium text-gray-900 mb-2 leading-tight group-hover:text-brand-red transition-colors duration-300 line-clamp-2 min-h-[2.5em]">
            {product.name}
          </h3>
          
          <div className="mt-auto flex flex-col gap-2 w-full">
              <span className="text-base sm:text-xl font-bold font-serif text-brand-red">
                  {product.price.toFixed(2)} ₺
              </span>

              <button 
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className={`w-full relative overflow-hidden group/btn py-2 sm:py-3 bg-brand-cream border border-brand-red/20 hover:border-brand-red text-brand-red hover:bg-brand-red hover:text-white rounded-lg transition-all duration-300 ${isAdding ? 'opacity-90 cursor-wait' : ''}`}
              >
                  <div className="flex items-center justify-center gap-2">
                      {isAdding ? (
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      ) : (
                          <>
                              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">Sepete Ekle</span>
                              <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                          </>
                      )}
                  </div>
              </button>
          </div>
        </div>
      </div>
    );
  }

  // LIST VIEW (Horizontal)
  return (
    <div className="group relative bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-brand-gold/30 transition-all duration-300 shadow-sm hover:shadow-md flex flex-row h-32 sm:h-56 animate-fade-in">
      
      {/* Image Section (Left) */}
      <div className="relative w-28 sm:w-1/3 min-w-[110px] h-full overflow-hidden">
        <div className="absolute top-2 left-2 z-20 flex flex-col gap-1">
            {product.isNew && <span className="bg-brand-red text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm">YENİ</span>}
        </div>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Content Section (Right) */}
      <div className="flex-1 p-3 sm:p-6 flex flex-col justify-center relative">
        <div className="flex justify-between items-start mb-1">
          <span className="text-[9px] sm:text-xs font-bold text-brand-gold uppercase tracking-wider truncate max-w-[100px]">{product.category}</span>
          <div className="hidden sm:flex text-brand-gold">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
          </div>
        </div>

        <h3 className="font-serif text-sm sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2 group-hover:text-brand-red transition-colors line-clamp-1">{product.name}</h3>
        
        <p className="hidden sm:block text-gray-500 mb-4 line-clamp-2 text-sm leading-relaxed">
          En taze mahsullerden özenle seçilip paketlenmiştir.
        </p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="text-lg sm:text-2xl font-serif font-bold text-brand-red">{product.price.toFixed(2)} ₺</span>
          </div>

          <button 
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`p-2 sm:px-6 sm:py-2 bg-brand-red text-white font-bold rounded-lg sm:rounded-full shadow-sm hover:bg-brand-gold hover:text-brand-red transition-all duration-300 flex items-center gap-2 ${isAdding ? 'opacity-70' : ''}`}
          >
              {isAdding ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                  <>
                    <span className="hidden sm:inline text-sm">Sepete Ekle</span>
                    <ShoppingBag className="w-4 h-4" />
                  </>
              )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;