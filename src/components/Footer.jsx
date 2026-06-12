import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-amber-600/30 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent mb-4">
              مستشار الستوكات
            </h3>
            <p className="text-gray-400">
              منصتك الموثوقة للتجارة الذكية والاستثمار الرابح في السوق العراقي.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-amber-400 transition">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-amber-400 transition">
                  المتجر
                </Link>
              </li>
              <li>
                <Link to="/consulting" className="text-gray-400 hover:text-amber-400 transition">
                  الاستشارات
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-white mb-4">الدعم</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition">
                  الأسئلة الشائعة
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition">
                  سياسة الخصوصية
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition">
                  شروط الخدمة
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4">تواصل معنا</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📧 info@advisor.iq</li>
              <li>📱 +964 770 000 0000</li>
              <li>📍 بغداد، العراق</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="grid md:grid-cols-2 gap-4 items-center">
            <p className="text-gray-400 text-sm">
              © 2024 مستشار الستوكات العراقي. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-4 md:justify-end">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
