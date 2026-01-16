import React from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-12 md:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-16">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl h-[350px] md:h-[500px]">
              <img 
                src="https://images.unsplash.com/photo-1532336414038-cf19250c5757?q=80&w=2670&auto=format&fit=crop" 
                alt="Baharat Pazarında Taç Baharat" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-brand-red/10"></div>
            </div>
            {/* Floating Badge - Visible but smaller on mobile */}
            <div className="absolute -bottom-4 -right-2 md:-bottom-6 md:-right-6 bg-brand-gold p-4 md:p-6 rounded-xl shadow-xl transform scale-90 md:scale-100">
              <p className="text-brand-red font-serif text-3xl md:text-4xl font-bold">Yeni</p>
              <p className="text-brand-red text-xs md:text-sm font-bold uppercase tracking-wide">Heyecan</p>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2">
            <span className="text-brand-gold font-bold uppercase tracking-widest text-xs md:text-sm mb-2 block">Hakkımızda</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Mutfaklarınıza Değer Katmak İçin <span className="text-brand-red">Yola Çıktık</span>
            </h2>
            <p className="text-gray-600 mb-6 text-base md:text-lg leading-relaxed">
              Taç Baharat olarak, doğanın bize sunduğu en saf lezzetleri sofralarınıza taşıyoruz. 
              Henüz yeni bir marka olmamıza rağmen, arkamızda köklü bir kalite anlayışı ve 
              tutku barındırıyoruz. Amacımız sadece baharat satmak değil, yemek kültürünüze 
              bir tutam mutluluk eklemektir.
            </p>
            
            <div className="space-y-3 md:space-y-4 mb-8">
              {[
                "Yerli ve doğal üretim süreçleri",
                "Yüksek kalite standartlarında paketleme",
                "Müşteri memnuniyeti odaklı hizmet",
                "Şeffaf ve güvenilir ticaret anlayışı"
              ].map((item, index) => (
                <div key={index} className="flex items-start md:items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-brand-green flex-shrink-0 mt-0.5 md:mt-0" />
                  <span className="text-gray-800 font-medium text-sm md:text-base">{item}</span>
                </div>
              ))}
            </div>

            <Link 
              href="/hakkimizda"
              className="w-full sm:w-auto text-center inline-block bg-brand-red text-white px-8 py-3.5 rounded-lg font-bold shadow-lg hover:bg-red-800 hover:shadow-xl transition-all duration-300"
            >
              Bizimle Tanışın
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;