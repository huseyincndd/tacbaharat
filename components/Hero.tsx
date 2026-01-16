import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[85vh] md:h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2670&auto=format&fit=crop" 
          alt="Çeşitli baharatlar" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-red/95 via-brand-red/80 to-brand-red/20 md:to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 w-full mt-16 md:mt-0">
        <div className="max-w-2xl text-white text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-gold/50 bg-brand-red/30 backdrop-blur-sm mb-6 mx-auto md:mx-0">
                <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
                <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase text-brand-gold">Yeni Hasat Ürünler Stokta</span>
            </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] mb-6 drop-shadow-lg">
            Doğadan Sofranıza <br />
            <span className="text-brand-gold italic">Lezzetin Tacı</span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-100 mb-8 md:mb-10 leading-relaxed font-light max-w-lg mx-auto md:mx-0">
            En taze, en doğal ve en kaliteli baharatları özenle seçiyor, 
            Taç Baharat güvencesiyle mutfaklarınıza getiriyoruz.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link 
              href="/urunler"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-brand-gold text-brand-red font-bold text-lg rounded-xl shadow-lg hover:bg-white transition-all duration-300 transform hover:-translate-y-1 active:scale-95 group"
            >
              Ürünleri Keşfet
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/hakkimizda"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 bg-white/5 backdrop-blur-sm text-white font-bold text-lg rounded-xl hover:bg-white hover:text-brand-red transition-all duration-300 active:scale-95"
            >
              Hikayemiz
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;