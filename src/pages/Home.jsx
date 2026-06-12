import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                مستشار الستوكات
              </span>
              <br />
              <span className="text-white">العراقي</span>
            </h1>
            <p className="text-xl text-gray-300">
              منصتك الموثوقة للتجارة الذكية والاستثمار الرابح. نوفر لك أفضل المنتجات بأسعار تنافسية مع استشارات متخصصة.
            </p>
            <div className="flex gap-4">
              <Link
                to="/shop"
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-bold transition transform hover:scale-105"
              >
                تصفح المتجر
              </Link>
              <Link
                to="/consulting"
                className="border-2 border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-white px-8 py-3 rounded-lg font-bold transition"
              >
                احصل على استشارة
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/20 rounded-lg p-8 border border-amber-500/30">
              <div className="aspect-square bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center text-6xl">
                🏪
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-slate-800/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              كيف يعمل؟
            </span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔍',
                title: 'ابحث عن المنتج',
                description: 'تصفح مجموعتنا الواسعة من المنتجات المختارة بعناية'
              },
              {
                icon: '💰',
                title: 'أسعار تنافسية',
                description: 'احصل على أفضل الأسعار مع ضمان جودة المنتجات'
              },
              {
                icon: '🚚',
                title: 'توصيل سريع',
                description: 'استلم طلبك بسرعة وأمان إلى عنوانك'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-900/50 border border-amber-500/20 rounded-lg p-8 hover:border-amber-500/50 transition">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-amber-400">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-16">
          <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
            المنتجات المميزة
          </span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'رينج لايت', price: '5,000 - 15,000 د.ع', emoji: '💡' },
            { name: 'فونديشن', price: '5,000 - 10,000 د.ع', emoji: '💄' },
            { name: 'سبيكر بلوتوث', price: '7,000 - 15,000 د.ع', emoji: '🔊' }
          ].map((product, idx) => (
            <div key={idx} className="bg-slate-800/50 border border-amber-500/20 rounded-lg overflow-hidden hover:border-amber-500/50 transition">
              <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/20 h-40 flex items-center justify-center text-5xl">
                {product.emoji}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <p className="text-amber-400 font-bold mb-4">{product.price}</p>
                <Link to="/shop" className="text-amber-400 hover:text-amber-300 font-bold">
                  عرض التفاصيل →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-500 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            جاهز للبدء؟
          </h2>
          <p className="text-xl text-amber-50 mb-8">
            انضم إلى آلاف العملاء الراضين واستمتع بتجربة تسوق فريدة
          </p>
          <Link
            to="/auth"
            className="bg-white text-amber-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition inline-block"
          >
            إنشاء حساب الآن
          </Link>
        </div>
      </section>
    </div>
  );
}
