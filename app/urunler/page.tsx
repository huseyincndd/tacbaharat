'use client';

import React, { useState, useEffect, useRef } from 'react';
import PageHeader from '../../components/PageHeader';
import ProductCard from '../../components/ProductCard';
import QuickBuyBar from '../../components/QuickBuyBar';
import { Product } from '../../types';
import { 
  Grid3X3, LayoutList, Search, ChevronDown, 
  X, Leaf, Flame, Sprout, Soup, Sparkles, SlidersHorizontal
} from 'lucide-react';

// Expanded Product Catalog
const allProducts: Product[] = [
  // --- Biber Grubu ---
  {
    id: 1,
    name: "Acı Pul Biber (1. Kalite)",
    category: "Biber Grubu",
    price: 85.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Ac%C4%B1-Pul-Biber.webp",
    isBestSeller: true
  },
  {
    id: 2,
    name: "İpek Pul Biber (Yağlı)",
    category: "Biber Grubu",
    price: 95.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Ac%C4%B1-Pul-Biber.webp",
    isNew: true
  },
  {
    id: 3,
    name: "Tatlı Pul Biber",
    category: "Biber Grubu",
    price: 80.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Isot-Biber.webp",
  },
  {
    id: 4,
    name: "Şanlıurfa İsot (Siyah)",
    category: "Biber Grubu",
    price: 110.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Isot-Biber.webp",
    isBestSeller: true
  },
  {
    id: 5,
    name: "Şanlıurfa İsot (Mor)",
    category: "Biber Grubu",
    price: 105.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Isot-Biber.webp",
  },
  {
    id: 6,
    name: "Atom Biber (Kurutulmuş)",
    category: "Biber Grubu",
    price: 140.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Ac%C4%B1-Pul-Biber.webp",
  },
  {
    id: 7,
    name: "Toz Kırmızı Biber (Acı)",
    category: "Biber Grubu",
    price: 85.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Ac%C4%B1-Pul-Biber.webp",
  },
  {
    id: 8,
    name: "Toz Kırmızı Biber (Tatlı)",
    category: "Biber Grubu",
    price: 80.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Ac%C4%B1-Pul-Biber.webp",
  },

  // --- Temel Baharatlar ---
  {
    id: 9,
    name: "Tane Karabiber (Vietnam)",
    category: "Temel Baharatlar",
    price: 150.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/K%C3%B6ri.webp",
    isNew: true
  },
  {
    id: 10,
    name: "Toz Karabiber",
    category: "Temel Baharatlar",
    price: 130.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/K%C3%B6ri.webp",
  },
  {
    id: 11,
    name: "Kimyon (Tane)",
    category: "Temel Baharatlar",
    price: 100.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Sumak.webp",
  },
  {
    id: 12,
    name: "Kimyon (Toz)",
    category: "Temel Baharatlar",
    price: 90.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Sumak.webp",
    isBestSeller: true
  },
  {
    id: 13,
    name: "Sumak (Ekşi)",
    category: "Temel Baharatlar",
    price: 90.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Sumak.webp",
    isBestSeller: true
  },
  {
    id: 14,
    name: "Zerdeçal (Kök)",
    category: "Temel Baharatlar",
    price: 160.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Nane.webp",
  },
  {
    id: 15,
    name: "Zerdeçal (Toz)",
    category: "Temel Baharatlar",
    price: 75.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Nane.webp",
  },
  {
    id: 16,
    name: "Zencefil (Toz)",
    category: "Temel Baharatlar",
    price: 85.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/K%C3%B6ri.webp",
  },
  {
    id: 17,
    name: "Tarçın (Kabuk)",
    category: "Temel Baharatlar",
    price: 180.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/K%C3%B6ri.webp",
  },
  {
    id: 18,
    name: "Tarçın (Toz)",
    category: "Temel Baharatlar",
    price: 95.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/K%C3%B6ri.webp",
  },

  // --- Otlar ---
  {
    id: 19,
    name: "Dağ Kekiği (Bilye)",
    category: "Otlar",
    price: 75.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Kekik.webp",
    isNew: true
  },
  {
    id: 20,
    name: "Kekik (Sivri)",
    category: "Otlar",
    price: 65.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Kekik.webp",
    isBestSeller: true
  },
  {
    id: 21,
    name: "Nane (Kuru)",
    category: "Otlar",
    price: 55.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Nane.webp",
  },
  {
    id: 22,
    name: "Biberiye",
    category: "Otlar",
    price: 70.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Kekik.webp",
  },
  {
    id: 23,
    name: "Fesleğen",
    category: "Otlar",
    price: 60.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Nane.webp",
  },
  {
    id: 24,
    name: "Defne Yaprağı",
    category: "Otlar",
    price: 80.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Kekik.webp",
    isNew: true
  },

  // --- Karışımlar ---
  {
    id: 25,
    name: "Köfte Baharatı (Özel)",
    category: "Karışımlar",
    price: 95.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Isot-Biber.webp",
    isBestSeller: true
  },
  {
    id: 26,
    name: "Köri (Hint)",
    category: "Karışımlar",
    price: 85.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/K%C3%B6ri.webp",
  },
  {
    id: 27,
    name: "Kebap Baharatı",
    category: "Karışımlar",
    price: 100.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Sumak.webp",
  },
  {
    id: 28,
    name: "Tavuk Baharatı",
    category: "Karışımlar",
    price: 85.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/K%C3%B6ri.webp",
  },
  {
    id: 29,
    name: "Yedi Türlü",
    category: "Karışımlar",
    price: 120.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Sumak.webp",
    isNew: true
  },
  {
    id: 30,
    name: "Kajun Baharatı",
    category: "Karışımlar",
    price: 110.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Ac%C4%B1-Pul-Biber.webp",
    isBestSeller: true
  },
  {
    id: 31,
    name: "Pizza Baharatı",
    category: "Karışımlar",
    price: 95.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Kekik.webp",
  },
  {
    id: 32,
    name: "Çiğ Köfte Seti",
    category: "Karışımlar",
    price: 150.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Isot-Biber.webp",
  },
];

const categories = [
  { id: 'all', name: 'Tümü', icon: Sparkles },
  { id: 'biber', name: 'Biber Grubu', icon: Flame },
  { id: 'temel', name: 'Temel Baharatlar', icon: Sprout },
  { id: 'otlar', name: 'Otlar', icon: Leaf },
  { id: 'karisimlar', name: 'Karışımlar', icon: Soup },
];

export default function UrunlerPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [animateCards, setAnimateCards] = useState(false);
  const productsSectionRef = useRef<HTMLElement>(null);

  // Trigger animation on mount
  useEffect(() => {
    setAnimateCards(true);
  }, []);

  // Scroll to products section when category changes
  useEffect(() => {
    if (productsSectionRef.current) {
      const offset = 100; // Account for sticky header
      const elementPosition = productsSectionRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, [selectedCategory]);

  const getCategoryFilter = (cat: string) => {
    switch(cat) {
      case 'biber': return 'Biber Grubu';
      case 'temel': return 'Temel Baharatlar';
      case 'otlar': return 'Otlar';
      case 'karisimlar': return 'Karışımlar';
      default: return null;
    }
  };

  const filteredProducts = allProducts
    .filter(product => {
      const categoryMatch = selectedCategory === 'all' || product.category === getCategoryFilter(selectedCategory);
      const searchMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
      return categoryMatch && searchMatch;
    })
    .sort((a, b) => {
      switch(sortBy) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'name': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <div className="pt-[80px]">
          <PageHeader 
          title="Lezzet Koleksiyonu" 
          subtitle="Sofranıza doğallık katan, özenle seçilmiş premium baharatlar."
          backgroundImage="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2670&auto=format&fit=crop"
        />
      </div>

      {/* Promotion Banner */}
      <div className="bg-brand-red text-white py-2 overflow-hidden relative shadow-md">
        <div className="flex animate-slide-in-right whitespace-nowrap">
            <div className="flex items-center gap-8 mx-auto animate-pulse">
                <span className="flex items-center gap-2 text-xs md:text-sm font-medium"><span className="text-brand-gold">★</span> 500 TL Üzeri Kargo Bedava</span>
                <span className="text-white/30">|</span>
                <span className="flex items-center gap-2 text-xs md:text-sm font-medium"><span className="text-brand-gold">★</span> İndirim Kodu: TAC10</span>
            </div>
        </div>
      </div>

      <section ref={productsSectionRef} className="py-6 md:py-12 px-2 sm:px-6 lg:px-8 max-w-[1440px] mx-auto pb-24 md:pb-20">
        
        {/* Floating Filter Bar */}
        <div className="sticky top-[70px] z-40 mb-8 transition-all duration-300">
          <div className="bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-white/50 p-4">
            
            {/* Top Row: Search & Sort Controls */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-4">
              
              {/* Search */}
              <div className="relative w-full md:w-80 group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brand-red transition-colors" />
                  <input 
                      type="text" 
                      placeholder="Baharat ara..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 focus:bg-white focus:border-brand-gold/30 hover:bg-white rounded-xl text-sm transition-all outline-none shadow-sm"
                  />
              </div>

              {/* Controls (Sort & View) */}
              <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 no-scrollbar">
                  {/* Sort */}
                  <div className="relative flex-1 md:flex-none min-w-[160px]">
                      <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                          className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 pr-10 text-sm font-medium text-gray-700 focus:border-brand-gold outline-none cursor-pointer shadow-sm"
                      >
                          <option value="default">Sıralama: Önerilen</option>
                          <option value="price-asc">Fiyat: Artan</option>
                          <option value="price-desc">Fiyat: Azalan</option>
                          <option value="name">İsim: A-Z</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>

                  {/* View Mode (Hidden on mobile mostly, simplified) */}
                  <div className="hidden sm:flex bg-gray-100 p-1 rounded-xl">
                      <button
                          onClick={() => setViewMode('grid')}
                          className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white text-brand-red shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                      >
                          <Grid3X3 className="w-5 h-5" />
                      </button>
                      <button
                          onClick={() => setViewMode('list')}
                          className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white text-brand-red shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                      >
                          <LayoutList className="w-5 h-5" />
                      </button>
                  </div>
              </div>
            </div>

            {/* Bottom Row: Scrollable Categories (Fixed Overflow) */}
            <div className="w-full overflow-x-auto pb-1 -mx-0 no-scrollbar touch-pan-x">
               <div className="flex items-center gap-2 min-w-max px-1">
                {categories.map((category) => {
                  const Icon = category.icon;
                  const isActive = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 border ${
                        isActive
                          ? 'bg-brand-red text-white border-brand-red shadow-md transform scale-105'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-brand-gold hover:text-brand-red'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-brand-gold' : 'text-gray-400'}`} />
                      {category.name}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* Active Filters Summary (Minimalist) */}
        {(searchTerm || selectedCategory !== 'all') && (
            <div className="flex items-center gap-2 mb-6 px-2 animate-fade-in overflow-x-auto no-scrollbar">
                <button onClick={() => {setSearchTerm(''); setSelectedCategory('all');}} className="flex-shrink-0 text-xs text-brand-red underline font-medium mr-2">Temizle</button>
                {selectedCategory !== 'all' && (
                    <span className="flex-shrink-0 inline-flex items-center gap-1 px-3 py-1 bg-white border border-brand-red/10 rounded-full text-xs font-bold text-gray-700 shadow-sm">
                        {categories.find(c => c.id === selectedCategory)?.name}
                    </span>
                )}
                {searchTerm && (
                    <span className="flex-shrink-0 inline-flex items-center gap-1 px-3 py-1 bg-white border border-brand-gold/20 rounded-full text-xs font-bold text-gray-700 shadow-sm">
                        "{searchTerm}"
                    </span>
                )}
            </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className={`grid gap-3 sm:gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1 max-w-4xl mx-auto'
          }`}>
            {filteredProducts.map((product, index) => (
              <div 
                key={product.id} 
                className={`transition-all duration-500 ${animateCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${Math.min(index * 30, 600)}ms` }}
              >
                <ProductCard product={product} variant={viewMode} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm mx-4">
            <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-brand-gold/50" />
            </div>
            <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Ürün Bulunamadı</h3>
            <p className="text-gray-500 text-sm mb-6 max-w-[200px] text-center">
              Arama kriterlerinizi değiştirerek tekrar deneyin.
            </p>
            <button 
                onClick={() => {setSearchTerm(''); setSelectedCategory('all');}}
                className="px-6 py-2.5 bg-brand-red text-white rounded-lg text-sm font-bold shadow-lg"
            >
                Filtreleri Temizle
            </button>
          </div>
        )}

      </section>

      {/* Quick Buy Bar - Cart Summary (Fixed Bottom) */}
      <QuickBuyBar />
    </div>
  );
}