'use client';

import React from 'react';
import PageHeader from '../../components/PageHeader';
import { RefreshCw, FileText, CheckCircle2, XCircle } from 'lucide-react';

export default function IadePage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] animate-fade-in">
      <div className="pt-[80px]">
        <PageHeader 
          title="İade ve Değişim" 
          subtitle="Müşteri memnuniyeti önceliğimizdir. İade süreçleri hakkında bilgiler."
          backgroundImage="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2670&auto=format&fit=crop"
        />
      </div>

      <section className="py-16 max-w-5xl mx-auto px-4">
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            
            {/* Header Area */}
            <div className="bg-brand-red p-8 md:p-12 text-white text-center">
                <RefreshCw className="w-16 h-16 mx-auto mb-6 text-brand-gold opacity-80" />
                <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">İade Politikamız</h2>
                <p className="text-brand-cream/80 max-w-2xl mx-auto text-lg">
                    Taç Baharat olarak ürünlerimizin arkasındayız. Herhangi bir memnuniyetsizlik durumunda 
                    yasal haklarınız çerçevesinde yanınızdayız.
                </p>
            </div>

            <div className="p-8 md:p-12 space-y-12">
                
                {/* Conditions */}
                <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <FileText className="text-brand-gold" />
                        İade Koşulları
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                            <h4 className="font-bold text-green-800 mb-4 flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5" />
                                Kabul Edilen Durumlar
                            </h4>
                            <ul className="space-y-3 text-sm text-green-700">
                                <li>• Orijinal ambalajı açılmamış ürünler</li>
                                <li>• Kargoda hasar görmüş (tutanaklı) ürünler</li>
                                <li>• Yanlış gönderilen ürünler</li>
                                <li>• Teslimat tarihinden itibaren 14 gün geçmemiş siparişler</li>
                            </ul>
                        </div>
                        <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                            <h4 className="font-bold text-red-800 mb-4 flex items-center gap-2">
                                <XCircle className="w-5 h-5" />
                                Kabul Edilmeyen Durumlar
                            </h4>
                            <ul className="space-y-3 text-sm text-red-700">
                                <li>• Ambalajı açılmış ve kullanılmış ürünler</li>
                                <li>• Tüketici hatası sonucu zarar görmüş ürünler</li>
                                <li>• İade süresi (14 gün) geçmiş ürünler</li>
                                <li>• Hijyen kuralları gereği gıda güvenliğini bozan durumlar</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Steps */}
                <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-8">İade Süreci Nasıl İşler?</h3>
                    <div className="relative">
                        {/* Line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 md:hidden"></div>
                        
                        <div className="grid gap-8">
                            {[
                                { title: "Talep Oluşturun", desc: "İletişim sayfasından veya info@tacbaharat.com.tr adresinden iade talebinizi bize iletin." },
                                { title: "Kodu Alın", desc: "Müşteri hizmetlerimiz size özel bir iade kargo kodu iletecektir." },
                                { title: "Kargolayın", desc: "Ürünleri faturasıyla birlikte hasar görmeyecek şekilde paketleyip anlaşmalı kargoya teslim edin." },
                                { title: "Geri Ödeme", desc: "Ürünler depomuza ulaşıp kontrol edildikten sonra 3-7 iş günü içinde ücret iadeniz yapılır." }
                            ].map((step, idx) => (
                                <div key={idx} className="relative flex items-start gap-6 group">
                                    <div className="w-16 h-16 rounded-2xl bg-brand-cream border-2 border-brand-gold flex items-center justify-center flex-shrink-0 text-xl font-bold text-brand-red shadow-lg z-10 group-hover:scale-110 transition-transform duration-300">
                                        {idx + 1}
                                    </div>
                                    <div className="pt-3">
                                        <h4 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h4>
                                        <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Note */}
                <div className="bg-gray-50 p-6 rounded-xl text-center text-sm text-gray-500">
                    <p>
                        Kredi kartı ile yapılan ödemelerin iadesi bankanızın süreçlerine bağlı olarak ekstrenize yansıması 
                        birkaç gün sürebilir. Bu süreçte bankanızla iletişime geçebilirsiniz.
                    </p>
                </div>

            </div>
        </div>
      </section>
    </div>
  );
}
