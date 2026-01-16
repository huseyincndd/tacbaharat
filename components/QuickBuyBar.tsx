'use client';

import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const QuickBuyBar: React.FC = () => {
  const { totalItems, totalPrice, setIsCartOpen, items } = useCart();

  // Sepet boşsa gösterilmez
  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-brand-gold shadow-2xl transform transition-all duration-300 animate-slide-up">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Cart Summary */}
          <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-brand-red rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-brand-gold text-white rounded-full flex items-center justify-center text-xs sm:text-sm font-bold border-2 border-white">
                  {totalItems}
                </span>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <div>
                  <p className="text-xs sm:text-sm text-gray-600">
                    <span className="font-semibold text-gray-900">{totalItems}</span> ürün
                  </p>
                  <p className="text-base sm:text-lg md:text-xl font-bold text-brand-red">
                    {totalPrice.toFixed(2)} ₺
                  </p>
                </div>
                {totalPrice < 500 && (
                  <div className="text-[10px] sm:text-xs bg-brand-cream text-brand-red px-2 py-1 rounded-full font-bold whitespace-nowrap">
                    {(500 - totalPrice).toFixed(2)} ₺ daha ekleyin, kargo bedava!
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex-shrink-0 flex items-center gap-1.5 sm:gap-2 bg-brand-red text-white px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold hover:bg-red-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 whitespace-nowrap"
          >
            <span className="hidden sm:inline">Sepete Git</span>
            <span className="sm:hidden">Sepet</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickBuyBar;
