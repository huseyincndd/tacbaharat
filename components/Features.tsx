import React from 'react';
import { ShieldCheck, Truck, Leaf, Award } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Leaf className="w-8 h-8 md:w-10 md:h-10" />,
      title: "%100 Doğal",
      description: "Katkı maddesi içermeyen, tarladan sofranıza en doğal haliyle."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 md:w-10 md:h-10" />,
      title: "Güvenilir Üretim",
      description: "Hijyenik tesislerimizde, gıda güvenliği standartlarına uygun paketleme."
    },
    {
      icon: <Truck className="w-8 h-8 md:w-10 md:h-10" />,
      title: "Hızlı Teslimat",
      description: "Özel korumalı paketlerimizle tazeliği bozulmadan kapınızda."
    },
    {
      icon: <Award className="w-8 h-8 md:w-10 md:h-10" />,
      title: "Premium Kalite",
      description: "Yılların tecrübesiyle seçilen en kaliteli mahsuller."
    }
  ];

  return (
    <section className="relative z-20 px-4 md:px-0">
      <div className="max-w-7xl mx-auto -mt-12 md:-mt-20 bg-white rounded-2xl md:rounded-xl shadow-xl border-b-4 border-brand-gold overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 md:p-8 group hover:bg-brand-cream/30 transition-colors duration-300">
              <div className="mb-4 p-3 md:p-4 bg-brand-cream rounded-full text-brand-red group-hover:bg-brand-red group-hover:text-brand-gold transition-colors duration-300 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-lg md:text-xl font-serif font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-[200px] mx-auto">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;