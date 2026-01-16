'use client';

import React, { useState, useRef, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';
import { MapPin, Phone, Mail, Send, CheckCircle, Instagram, Facebook, Twitter, ChevronDown, Check } from 'lucide-react';

export default function IletisimPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const subjects = [
    { id: 'siparis', label: 'Sipariş Durumu / Kargo' },
    { id: 'bilgi', label: 'Ürün Bilgisi & Stok' },
    { id: 'toptan', label: 'Kurumsal / Toptan Satış' },
    { id: 'oneri', label: 'Öneri ve Şikayet' },
    { id: 'diger', label: 'Diğer Konular' }
  ];

  // Dropdown dışına tıklanınca kapatma
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!formData.subject) return; // Konu seçilmemişse gönderme
    
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectSubject = (label: string) => {
    setFormData({ ...formData, subject: label });
    setIsDropdownOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] pb-0">
      <div className="pt-[80px]">
          <PageHeader 
          title="Bize Ulaşın" 
          subtitle="Sorularınız, iş birlikleri veya sadece bir merhaba için buradayız."
          backgroundImage="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2670&auto=format&fit=crop"
        />
      </div>

      <div className="relative z-20 -mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[750px]">
          
          {/* Left Side - Info Panel */}
          <div className="lg:w-2/5 bg-brand-red text-white p-10 md:p-14 relative overflow-hidden flex flex-col justify-between">
            {/* Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#C5994C 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-serif font-bold text-brand-gold mb-6">İletişim Bilgileri</h2>
              <p className="text-gray-200 mb-10 leading-relaxed font-light text-lg">
                Baharatlarımızın kokusunu takip edin veya aşağıdaki kanallardan bize ulaşın. 
                Size yardımcı olmaktan mutluluk duyarız.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-red transition-all duration-300 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-brand-gold text-xs font-bold uppercase tracking-wider mb-1">Telefon</p>
                    <p className="font-medium text-lg">+90 (232) 123 45 67</p>
                    <p className="text-white/60 text-sm">Hafta içi 09:00 - 18:00</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-red transition-all duration-300 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-brand-gold text-xs font-bold uppercase tracking-wider mb-1">E-Posta</p>
                    <p className="font-medium text-lg">info@tacbaharat.com.tr</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-brand-red transition-all duration-300 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-brand-gold text-xs font-bold uppercase tracking-wider mb-1">Merkez Ofis</p>
                    <p className="font-medium text-lg leading-snug">Gıda Çarşısı Yenişehir Mah.<br/>1234. Sokak No:10<br/>Konak / İzmir</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12 pt-8 border-t border-white/10">
              <p className="text-sm text-white/60 mb-4">Bizi sosyal medyada takip edin:</p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-gold hover:border-brand-gold hover:text-brand-red transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-brand-gold/20 rounded-full blur-3xl"></div>
          </div>

          {/* Right Side - New Form Design */}
          <div className="lg:w-3/5 p-8 md:p-14 bg-white relative flex flex-col justify-center">
            
            {/* Arka plan dekoru */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-brand-cream/50 rounded-bl-full pointer-events-none opacity-50"></div>

            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6 animate-bounce-once border-4 border-green-100">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">Teşekkürler!</h3>
                <p className="text-gray-600 text-lg max-w-md">
                  Mesajınız bize başarıyla ulaştı. Ekibimiz en kısa sürede sizinle iletişime geçecektir.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 px-8 py-3 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Yeni mesaj gönder
                </button>
              </div>
            ) : (
              <>
                <div className="mb-10 relative">
                  <h3 className="text-3xl font-serif font-bold text-gray-900 mb-3">Size Nasıl Yardımcı Olabiliriz?</h3>
                  <p className="text-gray-500">Aşağıdaki formu doldurun, en kısa sürede dönüş yapalım.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Name & Email Row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-xs font-bold text-brand-red uppercase tracking-wider mb-2 ml-1">Ad Soyad</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="İsim Soyisim"
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold text-gray-800 placeholder-gray-400 transition-all duration-300 outline-none"
                      />
                    </div>
                    <div className="group">
                      <label className="block text-xs font-bold text-brand-red uppercase tracking-wider mb-2 ml-1">E-posta</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="ornek@mail.com"
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold text-gray-800 placeholder-gray-400 transition-all duration-300 outline-none"
                      />
                    </div>
                  </div>

                  {/* Phone & Subject Row */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-xs font-bold text-brand-red uppercase tracking-wider mb-2 ml-1">Telefon</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(5XX) XXX XX XX"
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold text-gray-800 placeholder-gray-400 transition-all duration-300 outline-none"
                      />
                    </div>

                    {/* Custom Dropdown */}
                    <div className="group relative" ref={dropdownRef}>
                      <label className="block text-xs font-bold text-brand-red uppercase tracking-wider mb-2 ml-1">Konu</label>
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className={`w-full px-5 py-4 text-left border rounded-xl flex items-center justify-between transition-all duration-300 outline-none ${
                            isDropdownOpen 
                            ? 'bg-white border-brand-gold ring-2 ring-brand-gold/20' 
                            : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        <span className={`${formData.subject ? 'text-gray-800' : 'text-gray-400'}`}>
                            {formData.subject || "Konu Seçiniz"}
                        </span>
                        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      {/* Dropdown Menu */}
                      <div className={`absolute z-50 top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 origin-top transform ${
                          isDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'
                      }`}>
                        {subjects.map((item) => (
                            <div 
                                key={item.id}
                                onClick={() => handleSelectSubject(item.label)}
                                className="px-5 py-3 hover:bg-brand-cream cursor-pointer text-gray-700 text-sm font-medium flex items-center justify-between group/item"
                            >
                                {item.label}
                                {formData.subject === item.label && <Check className="w-4 h-4 text-brand-green" />}
                            </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="group">
                    <label className="block text-xs font-bold text-brand-red uppercase tracking-wider mb-2 ml-1">Mesajınız</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Size nasıl yardımcı olabiliriz?"
                      rows={4}
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold text-gray-800 placeholder-gray-400 transition-all duration-300 outline-none resize-none"
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full md:w-auto px-10 py-4 bg-brand-red text-white rounded-xl font-bold uppercase tracking-wider shadow-lg hover:bg-red-800 hover:shadow-brand-red/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
                    >
                      <span>Gönder</span>
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full h-[450px] bg-gray-200 relative grayscale hover:grayscale-0 transition-all duration-700">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3125.8686654775825!2d27.13744631531967!3d38.41885797965063!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14bbd8619e0f8c2b%3A0x5c6d2a7d9e9b4a0!2sKonak%2C%20%C4%B0zmir!5e0!3m2!1str!2str!4v1620000000000!5m2!1str!2str"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 md:left-8 md:transform-none bg-white p-6 rounded-xl shadow-2xl max-w-xs w-full">
            <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-bold text-gray-800">Şu an Açığız</span>
            </div>
            <p className="text-xs text-gray-500">Mağazamızı ziyaret edip ürünleri yerinde inceleyebilirsiniz.</p>
             <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="mt-3 block w-full text-center py-2 bg-brand-cream text-brand-red font-bold text-sm rounded-lg hover:bg-brand-red hover:text-white transition-colors"
            >
                Yol Tarifi Al
            </a>
        </div>
      </div>
    </div>
  );
}