'use client';

import React, { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Link from 'next/link';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

export default function SssPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Siparişim ne zaman kargoya verilir?",
      answer: "Hafta içi saat 15:00'e kadar verilen siparişler aynı gün kargoya teslim edilmektedir. Cumartesi günleri saat 11:00'e kadar verilen siparişler aynı gün, Pazar günü verilen siparişler ise Pazartesi günü işleme alınır."
    },
    {
      question: "Hangi kargo firmaları ile çalışıyorsunuz?",
      answer: "Gönderimlerimizi ağırlıklı olarak Yurtiçi Kargo ve Aras Kargo ile sağlamaktayız. Bulunduğunuz bölgeye göre en hızlı teslimatı sağlayacak firma otomatik olarak seçilmektedir."
    },
    {
      question: "Ödeme seçenekleri nelerdir?",
      answer: "Sitemiz üzerinden kredi kartı veya banka kartı (Visa, MasterCard, Troy) ile güvenli ödeme yapabilirsiniz. Ödeme altyapımız Iyzico ve PayTR tarafından korunmakta olup 256-bit SSL sertifikası ile şifrelenmektedir. Kapıda ödeme seçeneğimiz bulunmamaktadır."
    },
    {
      question: "Baharatlarınızın tazeliğini nasıl koruyorsunuz?",
      answer: "Ürünlerimiz haftalık olarak taze çekilmekte ve paketlenmektedir. Özel kilitli (doypack) ambalajlarımız sayesinde baharatlarınız hava ve nemden etkilenmeden uzun süre tazeliğini korur."
    },
    {
      question: "İade ve değişim yapabilir miyim?",
      answer: "Ambalajı açılmamış, zarar görmemiş ürünleri teslim aldıktan sonra 14 gün içerisinde iade edebilirsiniz. Gıda güvenliği sebebiyle ambalajı açılmış ürünlerde iade kabul edilmemektedir. Detaylı bilgi için İade ve Değişim sayfamızı inceleyebilirsiniz."
    },
    {
      question: "Toptan satışınız var mı?",
      answer: "Evet, restoran, otel ve işletmeler için toptan satışımız mevcuttur. Kurumsal talepleriniz için iletişim sayfamızdaki formu doldurabilir veya info@tacbaharat.com.tr adresine mail atabilirsiniz."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] animate-fade-in">
      <div className="pt-[80px]">
        <PageHeader 
          title="Sıkça Sorulan Sorular" 
          subtitle="Aklınıza takılan soruların cevaplarını burada bulabilirsiniz."
          backgroundImage="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2670&auto=format&fit=crop"
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100 bg-brand-cream/30">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-red flex items-center justify-center text-white">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold text-gray-900">Merak Ettikleriniz</h2>
                <p className="text-gray-500 text-sm">Sıkça karşılaştığımız soruları sizin için derledik.</p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {faqs.map((faq, index) => (
              <div key={index} className="group">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className={`font-medium text-lg ${openIndex === index ? 'text-brand-red' : 'text-gray-800'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center transition-all duration-300 ${openIndex === index ? 'bg-brand-red border-brand-red text-white rotate-180' : 'text-gray-400 group-hover:border-brand-gold group-hover:text-brand-gold'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-6 pt-0 text-gray-600 leading-relaxed bg-gray-50/50">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-8 bg-brand-red text-white text-center">
            <h3 className="font-serif font-bold text-2xl mb-2">Başka sorunuz mu var?</h3>
            <p className="text-brand-cream/80 mb-6">Müşteri temsilcilerimiz size yardımcı olmaktan mutluluk duyacaktır.</p>
            <Link href="/iletisim" className="inline-flex items-center gap-2 bg-brand-gold text-brand-red px-6 py-3 rounded-xl font-bold hover:bg-white transition-colors">
              <MessageCircle className="w-5 h-5" />
              Bize Ulaşın
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
