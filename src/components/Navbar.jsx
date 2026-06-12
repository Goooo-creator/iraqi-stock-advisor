import { Link } from 'react-router-dom';
import { useState } from 'react';
import Cart from './Cart';
import { useUserStore } from '../store/userStore';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);

  return (
    <nav className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-amber-600/30 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              🏪 مستشار الستوكات
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-300 hover:text-amber-400 transition">
              الرئيسية
            </Link>
            <Link to="/shop" className="text-gray-300 hover:text-amber-400 transition">
              المتجر
            </Link>
            <Link to="/consulting" className="text-gray-300 hover:text-amber-400 transition">
              الاستشارات
            </Link>
            <Cart />
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-300 text-sm">
                  {user?.name || 'مستخدم'}
                </span>
                <button
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition text-sm"
                >
                  تسجيل خروج
                </button>
              </div>
            ) : (
              <Link to="/auth" className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition">
                تسجيل الدخول
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-amber-400"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block text-gray-300 hover:text-amber-400 py-2">
              الرئيسية
            </Link>
            <Link to="/shop" className="block text-gray-300 hover:text-amber-400 py-2">
              المتجر
            </Link>
            <Link to="/consulting" className="block text-gray-300 hover:text-amber-400 py-2">
              الاستشارات
            </Link>
            {isAuthenticated ? (
              <>
                <span className="block text-gray-300 py-2">
                  {user?.name || 'مستخدم'}
                </span>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="block w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                >
                  تسجيل خروج
                </button>
              </>
            ) : (
              <Link to="/auth" className="block bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition">
                تسجيل الدخول
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
