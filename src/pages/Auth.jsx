import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const login = useUserStore((state) => state.login);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);

  // إعادة التوجيه إذا كان المستخدم مسجل دخول
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // التحقق من صحة البيانات
      if (!formData.email || !formData.password) {
        throw new Error('يرجى ملء جميع الحقول');
      }

      if (!isLogin && formData.password !== formData.confirmPassword) {
        throw new Error('كلمات المرور غير متطابقة');
      }

      // محاكاة تسجيل دخول محلي
      const userData = {
        id: Date.now(),
        email: formData.email,
        name: formData.name || formData.email.split('@')[0],
        loginMethod: 'email'
      };

      const token = `token_${Date.now()}`;
      login(userData, token);

      // إعادة التوجيه
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFacebookLogin = () => {
    setLoading(true);
    const facebookAppId = import.meta.env.VITE_FACEBOOK_APP_ID;
    const redirectUri = import.meta.env.VITE_FACEBOOK_REDIRECT_URI;

    if (!facebookAppId) {
      setError('لم يتم تكوين Facebook App ID');
      setLoading(false);
      return;
    }

    // بناء رابط تسجيل الدخول عبر Facebook
    const facebookAuthUrl = `https://www.facebook.com/v18.0/dialog/oauth?client_id=${facebookAppId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=email,public_profile&response_type=code`;

    // فتح نافذة تسجيل الدخول
    window.location.href = facebookAuthUrl;
  };

  const handleTikTokLogin = () => {
    setError('تطبيق TikTok قيد الانتظار للموافقة');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-slate-800/50 border border-amber-500/20 rounded-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                مستشار الستوكات
              </span>
            </h1>
            <p className="text-gray-400">
              {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none transition"
                  placeholder="أدخل اسمك"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none transition"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-300 mb-2">
                كلمة المرور
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none transition"
                placeholder="••••••••"
              />
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">
                  تأكيد كلمة المرور
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none transition"
                  placeholder="••••••••"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-gray-600 text-white font-bold py-2 rounded-lg transition mt-6"
            >
              {loading ? 'جاري المعالجة...' : (isLogin ? 'دخول' : 'إنشاء حساب')}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-600"></div>
            <span className="px-3 text-gray-400 text-sm">أو</span>
            <div className="flex-1 border-t border-gray-600"></div>
          </div>

          {/* Social Login */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleFacebookLogin}
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-bold py-2 rounded-lg transition flex items-center justify-center gap-2"
            >
              <span>f</span>
              تسجيل دخول عبر Facebook
            </button>
            <button
              type="button"
              onClick={handleTikTokLogin}
              disabled={loading}
              className="w-full bg-black hover:bg-gray-900 disabled:bg-gray-600 text-white font-bold py-2 rounded-lg transition flex items-center justify-center gap-2"
            >
              <span>♪</span>
              تسجيل دخول عبر TikTok
            </button>
          </div>

          {/* Toggle */}
          <div className="text-center mt-6">
            <p className="text-gray-400">
              {isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                  setFormData({ email: '', password: '', confirmPassword: '', name: '' });
                }}
                className="text-amber-400 hover:text-amber-300 font-bold mr-2"
              >
                {isLogin ? 'إنشاء حساب' : 'تسجيل دخول'}
              </button>
            </p>
          </div>
        </div>

        {/* Footer Link */}
        <div className="text-center mt-6">
          <Link to="/" className="text-gray-400 hover:text-amber-400 transition">
            العودة إلى الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
