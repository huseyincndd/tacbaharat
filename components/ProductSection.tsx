import React from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import { Product } from '../types';

const products: Product[] = [
  {
    id: 1,
    name: "Acı Pul Biber",
    category: "Biber Grubu",
    price: 85.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Ac%C4%B1-Pul-Biber.webp",
    isBestSeller: true
  },
  {
    id: 2,
    name: "Şanlıurfa İsot",
    category: "Biber Grubu",
    price: 120.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Isot-Biber.webp",
  },
  {
    id: 3,
    name: "Dağ Kekiği",
    category: "Otlar",
    price: 65.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/Kekik.webp",
    isNew: true
  },
  {
    id: 4,
    name: "Köri",
    category: "Özel Karışımlar",
    price: 90.00,
    image: "https://villaqrmenu.b-cdn.net/tac-baharat/urunler/K%C3%B6ri.webp",
    isBestSeller: true
  }
];

const ProductSection: React.FC = () => {
  return (
    <section className="py-12 md:py-20 bg-brand-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <span className="text-brand-red font-bold uppercase tracking-widest text-xs md:text-sm mb-2 block">Lezzet Sırlarımız</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Öne Çıkan <span className="text-brand-red">Ürünlerimiz</span>
          </h2>
          <div className="w-16 md:w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-600 text-sm md:text-base max-w-2xl mx-auto px-4">
            Yemeklerinize eşsiz tatlar katacak, özenle seçilmiş en popüler baharatlarımızı keşfedin.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10 md:mt-12">
          <Link 
            href="/urunler"
            className="w-full sm:w-auto inline-block px-8 py-3.5 bg-white border-2 border-brand-red text-brand-red font-bold uppercase tracking-wide hover:bg-brand-red hover:text-white transition-colors duration-300 rounded-lg shadow-sm"
          >
            Tüm Ürünleri Gör
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;