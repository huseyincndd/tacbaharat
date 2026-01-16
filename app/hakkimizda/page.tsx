import PageHeader from '@/components/PageHeader';
import Image from 'next/image';
import { CheckCircle2, Users, Target, Award, Heart, Leaf, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Hakkımızda - Taç Baharat',
  description: 'Taç Baharat olarak doğanın bize sunduğu en saf lezzetleri sofralarınıza taşıyoruz.',
};

export default function HakkimizdaPage() {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Tutku",
      description: "Her bir ürünümüzü tutkuyla seçiyor, özenle işliyor ve sizlere sunuyoruz."
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Doğallık",
      description: "Katkı maddesi kullanmadan, doğanın sunduğu en saf haliyle ürünlerimizi hazırlıyoruz."
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Güven",
      description: "Şeffaf üretim süreçlerimiz ve kalite kontrollerimizle güveninizi kazanıyoruz."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Kalite",
      description: "En yüksek kalite standartlarında üretim yaparak mükemmelliği hedefliyoruz."
    }
  ];

  const stats = [
    { number: "50+", label: "Ürün Çeşidi" },
    { number: "10K+", label: "Mutlu Müşteri" },
    { number: "100%", label: "Doğal Ürün" },
    { number: "7/24", label: "Müşteri Desteği" }
  ];

  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="pt-[80px]">
          <PageHeader 
          title="Hakkımızda" 
          subtitle="Lezzetin ve kalitenin buluşma noktası"
          backgroundImage="https://images.unsplash.com/photo-1532336414038-cf19250c5757?q=80&w=2670&auto=format&fit=crop"
        />
      </div>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Image Side */}
            <div className="w-full lg:w-1/2 relative">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-brand-gold/20 rounded-full blur-3xl"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image 
                    src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop" 
                    alt="Taç Baharat Hikayesi" 
                    width={600}
                    height={500}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-8 -right-8 bg-brand-red p-8 rounded-2xl shadow-2xl">
                  <p className="text-brand-gold font-serif text-5xl font-bold">2024</p>
                  <p className="text-white text-sm font-semibold uppercase tracking-widest">Kuruluş</p>
                </div>
              </div>
            </div>

            {/* Text Side */}
            <div className="w-full lg:w-1/2">
              <span className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-2 block">Hikayemiz</span>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                Mutfaklarınıza Değer Katmak İçin <span className="text-brand-red">Yola Çıktık</span>
              </h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Taç Baharat olarak, doğanın bize sunduğu en saf lezzetleri sofralarınıza taşımak için yola çıktık. 
                  Henüz yeni bir marka olmamıza rağmen, arkamızda köklü bir kalite anlayışı ve tutku barındırıyoruz.
                </p>
                <p>
                  Amacımız sadece baharat satmak değil, yemek kültürünüze bir tutam mutluluk eklemektir. 
                  Her bir ürünümüzü özenle seçiyor, hijyenik koşullarda paketliyor ve kapınıza kadar getiriyoruz.
                </p>
                <p>
                  Türkiye&apos;nin dört bir yanından temin ettiğimiz baharatları, modern tesislerimizde işleyerek 
                  sizlere en taze ve en kaliteli haliyle sunuyoruz.
                </p>
              </div>
              
              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  "Yerli ve doğal üretim",
                  "Hijyenik paketleme",
                  "Hızlı teslimat"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2 bg-brand-cream px-4 py-2 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-brand-green" />
                    <span className="text-gray-800 font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-brand-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-brand-gold font-serif text-5xl md:text-6xl font-bold mb-2">{stat.number}</p>
                <p className="text-white/80 uppercase tracking-widest text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-2 block">Hedeflerimiz</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Misyon & <span className="text-brand-red">Vizyon</span>
            </h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-brand-cream to-white p-10 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-brand-red rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-brand-gold" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Misyonumuz</h3>
              <p className="text-gray-600 leading-relaxed">
                Türk mutfağının vazgeçilmez lezzeti olan baharatları, en taze ve en kaliteli haliyle 
                müşterilerimize ulaştırmak. Doğallıktan ödün vermeden, hijyenik koşullarda üretim yaparak 
                sofraların tadını zenginleştirmek.
              </p>
            </div>

            <div className="bg-gradient-to-br from-brand-cream to-white p-10 rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-brand-gold rounded-xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-brand-red" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">Vizyonumuz</h3>
              <p className="text-gray-600 leading-relaxed">
                Türkiye&apos;nin en güvenilir ve tercih edilen baharat markası olmak. Kalite ve müşteri 
                memnuniyetini her zaman ön planda tutarak, sektörde öncü konumumuzu sürdürmek ve 
                uluslararası pazarlara açılmak.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-2 block">Değerlerimiz</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
              Bizi Biz Yapan <span className="text-brand-red">Değerler</span>
            </h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow group">
                <div className="w-16 h-16 bg-brand-cream rounded-xl flex items-center justify-center mb-6 text-brand-red group-hover:bg-brand-red group-hover:text-brand-gold transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Image Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=2670&auto=format&fit=crop" 
              alt="Taç Baharat Ekibi" 
              width={1400}
              height={500}
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-red/90 to-transparent flex items-center">
              <div className="px-12 max-w-xl">
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                  Profesyonel Ekibimiz
                </h3>
                <p className="text-gray-200 text-lg leading-relaxed">
                  Deneyimli ve tutkulu ekibimizle, en kaliteli ürünleri sizlere sunmak için 
                  çalışıyoruz. Her adımda müşteri memnuniyetini ön planda tutuyoruz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

