import { useCartStore } from '../store/cartStore';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Cart() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);
  const [isOpen, setIsOpen] = useState(false);

  const totalPrice = getTotalPrice();
  const itemCount = items.length;

  return (
    <div className="relative">
      {/* Cart Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-300 hover:text-amber-400 transition"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        {itemCount > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {itemCount}
          </span>
        )}
      </button>

      {/* Cart Dropdown */}
      {isOpen && (
        <div className="absolute left-0 mt-2 w-96 bg-slate-800 border border-amber-500/30 rounded-lg shadow-xl z-50">
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-lg font-bold text-amber-400">سلة التسوق</h3>
          </div>

          {items.length > 0 ? (
            <>
              <div className="max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 border-b border-gray-700 flex gap-4 hover:bg-slate-700/50 transition"
                  >
                    <div className="flex-1">
                      <h4 className="font-bold text-white text-sm line-clamp-2">
                        {item.name}
                      </h4>
                      <p className="text-amber-400 text-sm mt-1">
                        {item.price_range}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="bg-slate-700 hover:bg-slate-600 text-white w-6 h-6 rounded text-sm"
                      >
                        -
                      </button>
                      <span className="text-white font-bold w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="bg-slate-700 hover:bg-slate-600 text-white w-6 h-6 rounded text-sm"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-400 hover:text-red-300 transition"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-700 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">الإجمالي:</span>
                  <span className="text-2xl font-bold text-amber-400">
                    {totalPrice.toLocaleString('ar-IQ')} د.ع
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      clearCart();
                      setIsOpen(false);
                    }}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg transition"
                  >
                    تفريغ السلة
                  </button>
                  <Link
                    to="/checkout"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 rounded-lg transition text-center"
                  >
                    الدفع
                  </Link>
                </div>
              </div>
            </>
          ) : (
            <div className="p-8 text-center">
              <p className="text-gray-400 mb-4">السلة فارغة</p>
              <Link
                to="/shop"
                onClick={() => setIsOpen(false)}
                className="text-amber-400 hover:text-amber-300 font-bold"
              >
                تصفح المتجر
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
