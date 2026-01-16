import PageHeader from '@/components/PageHeader';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

export const metadata = {
  title: 'Blog - Taç Baharat',
  description: 'Baharat dünyasından haberler, tarifler ve ipuçları.',
};

const blogPosts = [
  {
    id: 1,
    title: "Baharatların Sağlık Üzerindeki Etkileri",
    excerpt: "Günlük hayatımızda kullandığımız baharatların sağlığımız üzerindeki olumlu etkilerini keşfedin. Zerdeçal, kimyon ve daha fazlası...",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop",
    category: "Sağlık",
    author: "Taç Baharat",
    date: "15 Ocak 2024",
    readTime: "5 dk"
  },
  {
    id: 2,
    title: "Ev Yapımı Köfte Baharatı Tarifi",
    excerpt: "Profesyonel lezzette köfte baharatını evde nasıl hazırlayacağınızı adım adım anlattık. Artık marketlere gerek yok!",
    image: "https://images.unsplash.com/photo-1596097635121-14b63a7d5e20?q=80&w=800&auto=format&fit=crop",
    category: "Tarifler",
    author: "Taç Baharat",
    date: "12 Ocak 2024",
    readTime: "8 dk"
  },
  {
    id: 3,
    title: "Baharatları Doğru Saklama Yöntemleri",
    excerpt: "Baharatlarınızın tazeliğini ve aromasını uzun süre korumak için bilmeniz gereken saklama ipuçları.",
    image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?q=80&w=800&auto=format&fit=crop",
    category: "İpuçları",
    author: "Taç Baharat",
    date: "10 Ocak 2024",
    readTime: "4 dk"
  },
  {
    id: 4,
    title: "Dünya Mutfaklarından Baharat Kullanımı",
    excerpt: "Hint, Ortadoğu, Akdeniz ve Uzakdoğu mutfaklarında baharatların nasıl kullanıldığını keşfedin.",
    image: "https://images.unsplash.com/photo-1599909533601-ec8d8c74eb83?q=80&w=800&auto=format&fit=crop",
    category: "Kültür",
    author: "Taç Baharat",
    date: "8 Ocak 2024",
    readTime: "6 dk"
  },
  {
    id: 5,
    title: "Kış Aylarında Bağışıklık Güçlendiren Baharatlar",
    excerpt: "Soğuk kış günlerinde bağışıklık sisteminizi güçlendirmek için kullanabileceğiniz baharatlar ve tarifler.",
    image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?q=80&w=800&auto=format&fit=crop",
    category: "Sağlık",
    author: "Taç Baharat",
    date: "5 Ocak 2024",
    readTime: "5 dk"
  },
  {
    id: 6,
    title: "Acı Biberlerle Yapabileceğiniz 5 Lezzetli Tarif",
    excerpt: "Acı biberlerle yapabileceğiniz birbirinden lezzetli ve kolay tarifler. Her damak zevkine uygun seçenekler.",
    image: "https://images.unsplash.com/photo-1599940859674-a7fef05b94ae?q=80&w=800&auto=format&fit=crop",
    category: "Tarifler",
    author: "Taç Baharat",
    date: "3 Ocak 2024",
    readTime: "10 dk"
  },
];

const categories = ['Tümü', 'Sağlık', 'Tarifler', 'İpuçları', 'Kültür'];

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <div className="min-h-screen bg-brand-cream">
      <div className="pt-[80px]">
          <PageHeader 
          title="Blog" 
          subtitle="Baharat dünyasından haberler, tarifler ve ipuçları"
          backgroundImage="https://images.unsplash.com/photo-1506368249639-73a05d6f6488?q=80&w=2670&auto=format&fit=crop"
        />
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  index === 0
                    ? 'bg-brand-red text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-brand-gold hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Featured Post */}
          <div className="mb-16">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-gold text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Öne Çıkan
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-3">
                    {featuredPost.category}
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                    <span className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      {featuredPost.author}
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  <Link
                    href={`/blog/${featuredPost.id}`}
                    className="inline-flex items-center gap-2 text-brand-red font-bold hover:text-brand-gold transition-colors group"
                  >
                    Devamını Oku
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Other Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-brand-red transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 text-brand-red font-semibold text-sm hover:text-brand-gold transition-colors group/link"
                  >
                    Devamını Oku
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 border-2 border-brand-red text-brand-red font-bold uppercase tracking-wide hover:bg-brand-red hover:text-white transition-colors duration-300 rounded-full">
              Daha Fazla Yazı Yükle
            </button>
          </div>

          {/* Newsletter Section */}
          <div className="mt-20 bg-brand-red rounded-3xl p-8 md:p-12 text-center">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Bültenimize Abone Olun
            </h3>
            <p className="text-gray-200 max-w-2xl mx-auto mb-8">
              Yeni tarifler, baharat ipuçları ve özel kampanyalardan haberdar olmak için e-posta bültenimize abone olun.
            </p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 px-6 py-3 rounded-full text-gray-800 focus:ring-2 focus:ring-brand-gold outline-none"
              />
              <button
                type="submit"
                className="bg-brand-gold text-brand-red px-8 py-3 rounded-full font-bold hover:bg-white transition-colors"
              >
                Abone Ol
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

