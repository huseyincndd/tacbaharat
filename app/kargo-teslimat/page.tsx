'use client';

import React from 'react';
import PageHeader from '../../components/PageHeader';
import { Truck, Clock, MapPin, Package, ShieldCheck, AlertCircle } from 'lucide-react';

export default function KargoPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] animate-fade-in">
      <div className="pt-[80px]">
        <PageHeader 
          title="Kargo ve Teslimat" 
          subtitle="Siparişlerinizin size ulaşma süreci hakkında bilgiler."
          backgroundImage="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2670&auto=format&fit=crop"
        />
      </div>

      <section className="py-16 max-w-5xl mx-auto px-4">
        
        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-brand-gold hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-brand-cream rounded-xl flex items-center justify-center mb-6 text-brand-red">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="font-serif font-bold text-xl mb-3">Aynı Gün Kargo</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Hafta içi saat 15:00'e kadar verdiğiniz siparişler aynı gün kargoya teslim edilir.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-brand-red hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-brand-cream rounded-xl flex items-center justify-center mb-6 text-brand-red">
              <Truck className="w-8 h-8" />
            </div>
            <h3 className="font-serif font-bold text-xl mb-3">Ücretsiz Kargo</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              500 TL ve üzeri alışverişlerinizde kargo ücreti tarafımızca karşılanmaktadır.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-brand-green hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 bg-brand-cream rounded-xl flex items-center justify-center mb-6 text-brand-red">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="font-serif font-bold text-xl mb-3">Güvenli Paketleme</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Ürünleriniz zarar görmeyecek şekilde, özel korumalı ambalajlarda paketlenir.
            </p>
          </div>
        </div>

        {/* Detailed Content */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-10">
          
          <div className="flex gap-6">
            <div className="flex-shrink-0 mt-1">
              <MapPin className="w-6 h-6 text-brand-gold" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Teslimat Süreleri</h3>
              <p className="text-gray-600 mb-4">
                Siparişleriniz İzmir merkez depomuzdan gönderilmektedir. Teslimat süreleri kargo firmasının yoğunluğuna ve bulunduğunuz ilin uzaklığına göre değişiklik gösterebilir.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
                  Ege ve Marmara Bölgesi: 1-2 İş Günü
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
                  İç Anadolu ve Akdeniz: 2-3 İş Günü
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
                  Doğu ve Güneydoğu Anadolu: 3-4 İş Günü
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-10 flex gap-6">
            <div className="flex-shrink-0 mt-1">
              <Package className="w-6 h-6 text-brand-gold" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Kargo Takibi</h3>
              <p className="text-gray-600">
                Siparişiniz kargoya verildiğinde tarafınıza SMS ve E-posta yoluyla bilgilendirme yapılır. 
                Size iletilen gönderi takip numarası ile ilgili kargo firmasının web sitesinden veya 
                sitemizdeki "Siparişlerim" sayfasından kargonuzun durumunu takip edebilirsiniz.
              </p>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-yellow-800 mb-1">Önemli Bilgilendirme</h4>
              <p className="text-sm text-yellow-700">
                Kargo paketini teslim alırken lütfen kontrol ediniz. Eğer pakette herhangi bir hasar (yırtık, ezik, ıslanma vb.) 
                varsa kargo görevlisine "Hasar Tespit Tutanağı" tutturunuz ve ürünü teslim almayınız.
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
