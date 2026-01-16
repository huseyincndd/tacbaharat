'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowRight, ShieldCheck, Leaf, Truck, Lock } from 'lucide-react';
import { Logo } from './ui/Logo';

const Footer: React.FC = () => {

  return (
    <footer id="footer" className="bg-[#581316] text-white pt-16 pb-8 relative overflow-hidden border-t-8 border-brand-gold">
      
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#C5994C 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      {/* Decorative Top Curve */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Section: Brand & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center pb-12 border-b border-white/10 mb-12 gap-8">
            <div className="transform scale-110">
               <Logo variant="light" />
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-brand-gold font-serif italic hidden md:block mr-2">Bizi Takip Edin</span>
              {[
                { icon: Instagram, href: "#" },
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" }
              ].map((social, idx) => (
                <a 
                  key={idx}
                  href={social.href} 
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-brand-red transition-all duration-300 transform hover:-translate-y-1 group"
                >
                  <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Contact Info */}
          <div>
            <h3 className="text-xl font-serif font-bold text-brand-gold mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-brand-gold"></span>
              İletişim
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-gold group-hover:text-brand-red transition-colors">
                    <MapPin className="w-5 h-5" />
                </div>
                <Link href="/iletisim" className="text-gray-300 text-sm leading-relaxed group-hover:text-white transition-colors">
                  Gıda Çarşısı Yenişehir Mah. 1234. Sokak No:10 Konak / İzmir
                </Link>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-gold group-hover:text-brand-red transition-colors">
                    <Phone className="w-5 h-5" />
                </div>
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">+90 (232) 123 45 67</span>
              </li>
              <li className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-gold group-hover:text-brand-red transition-colors">
                    <Mail className="w-5 h-5" />
                </div>
                <span className="text-gray-300 text-sm group-hover:text-white transition-colors">info@tacbaharat.com.tr</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-serif font-bold text-brand-gold mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-brand-gold"></span>
              Kurumsal
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Hakkımızda', route: '/hakkimizda' },
                { label: 'Sıkça Sorulan Sorular', route: '/sss' },
                { label: 'Kargo ve Teslimat', route: '/kargo-teslimat' },
                { label: 'İade ve Değişim', route: '/iade-degisim' },
              ].map((item) => (
                <li key={item.route}>
                  <Link 
                    href={item.route}
                    className="flex items-center text-gray-400 hover:text-white transition-colors group text-sm w-full text-left"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-50 group-hover:translate-x-1 group-hover:text-brand-gold transition-all" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h3 className="text-xl font-serif font-bold text-brand-gold mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-brand-gold"></span>
              Ürünlerimiz
            </h3>
            <ul className="space-y-3">
              {['Biber Grubu', 'Temel Baharatlar', 'Doğal Otlar', 'Özel Karışımlar', 'Yeni Mahsuller', 'Toptan Satış'].map((item) => (
                <li key={item}>
                  <Link 
                    href="/urunler"
                    className="flex items-center text-gray-400 hover:text-white transition-colors group text-sm w-full text-left"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-50 group-hover:translate-x-1 group-hover:text-brand-gold transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

           {/* Column 4: Trust Badges */}
           <div>
            <h3 className="text-xl font-serif font-bold text-brand-gold mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-brand-gold"></span>
              Taç Güvencesi
            </h3>
            <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-brand-gold/30 transition-colors">
                    <ShieldCheck className="w-8 h-8 text-brand-gold" />
                    <div>
                        <p className="text-white font-bold text-sm">Güvenli Ödeme</p>
                        <p className="text-xs text-gray-400">256-bit SSL Koruması</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-brand-gold/30 transition-colors">
                    <Leaf className="w-8 h-8 text-brand-green" />
                    <div>
                        <p className="text-white font-bold text-sm">%100 Doğal</p>
                        <p className="text-xs text-gray-400">Katkısız Ürünler</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-brand-gold/30 transition-colors">
                    <Truck className="w-8 h-8 text-blue-400" />
                    <div>
                        <p className="text-white font-bold text-sm">Hızlı Kargo</p>
                        <p className="text-xs text-gray-400">Aynı Gün Teslimat</p>
                    </div>
                </div>
            </div>
           </div>

        </div>

        {/* Bottom Bar: Copyright & Payment */}
        <div className="border-t border-white/10 pt-8 flex flex-col-reverse md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
              <p className="text-sm text-gray-500">© 2026 <span className="text-brand-gold font-bold">Taç Baharat</span>. Tüm hakları saklıdır.</p>
              <div className="flex gap-4 mt-2 justify-center md:justify-start text-xs text-gray-600">
                <Link href="/kvkk" className="hover:text-gray-400 transition-colors">KVKK</Link>
                <span className="text-gray-700">•</span>
                <Link href="/gizlilik-politikasi" className="hover:text-gray-400 transition-colors">Gizlilik Politikası</Link>
                <span className="text-gray-700">•</span>
                <Link href="/mesafeli-satis-sozlesmesi" className="hover:text-gray-400 transition-colors">Mesafeli Satış Sözleşmesi</Link>
              </div>
          </div>

          {/* Payment Icons */}
          <div className="flex flex-wrap justify-center items-center gap-3">
             {/* Security Badge */}
             <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-md border border-white/10 mr-2">
                <Lock className="w-3 h-3 text-green-400" />
                <span className="text-[10px] text-gray-400 font-medium">SSL Secured</span>
             </div>

             {/* Visa */}
             <div className="bg-white h-8 px-2 rounded flex items-center shadow-sm opacity-80 hover:opacity-100 transition-opacity">
                <svg viewBox="0 0 48 16" className="h-4 w-auto" fill="#1434CB">
                    <path d="M19.9,2.7l-2.4,11.3h-3.9l2.4-11.3H19.9z M32.6,2.7l-1.6,7.7c-0.2,0.9-0.8,1.4-1.7,1.4c-0.1,0-0.3,0-0.4-0.1 l-5.6-2.7l3.5,13h4.2l6.1-15.1h-4.3C33,2.7,32.7,2.8,32.6,2.7z M47.8,7.9c-0.1-2.4-1.9-4.2-5.7-4.2c-3,0-5.1,1.5-5.2,3.7 c0,1.6,1.5,2.5,2.6,3c1.1,0.5,1.5,0.9,1.5,1.4c0,0.7-0.9,1.1-1.7,1.1c-1.1,0-1.7-0.2-2.7-0.6l-0.4-0.2l-0.4,2.5 c0.7,0.3,1.9,0.6,3.2,0.6c3.1,0,5.2-1.5,5.2-3.8c0-1.3-0.7-2.3-2.3-3c-0.9-0.5-1.5-0.8-1.5-1.3c0-0.4,0.5-0.9,1.6-0.9 c0.9,0,1.5,0.2,2,0.4L47.8,7.9z M9.1,8L6.4,2.9C6.2,2.4,5.6,2.7,5.6,2.7L2,14h4.2l0.8-2.2h5.1l0.5,2.2h3.7L9.1,8z M7.4,10.2 l1.5-4.1l0.9,4.1H7.4z"/>
                </svg>
             </div>

             {/* Mastercard */}
             <div className="bg-white h-8 px-2 rounded flex items-center shadow-sm opacity-80 hover:opacity-100 transition-opacity">
                <svg viewBox="0 0 24 16" className="h-6 w-auto">
                    <circle cx="7" cy="8" r="7" fill="#EB001B"/>
                    <circle cx="17" cy="8" r="7" fill="#F79E1B" fillOpacity="0.8"/>
                </svg>
             </div>

             {/* TROY */}
             <div className="bg-white h-8 px-2 rounded flex items-center shadow-sm opacity-80 hover:opacity-100 transition-opacity">
                 <div className="flex items-center gap-0.5">
                    <div className="w-3 h-3 rounded-full bg-[#00a3e0]"></div>
                    <span className="text-[#00a3e0] font-bold text-xs tracking-tighter">TROY</span>
                 </div>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;