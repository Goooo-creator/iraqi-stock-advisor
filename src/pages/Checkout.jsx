import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useUserStore } from '../store/userStore';

export default function Checkout() {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);
  const user = useUserStore((state) => state.user);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: '',
    governorate: '',
    address: ''
  });

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const totalPrice = getTotalPrice();
  const governorates = [
    'بغداد',
    'البصرة',
    'الموصل',
    'أربيل',
    'كركوك',
    'السليمانية',
    'النجف',
    'كربلاء',
    'الحلة',
    'الديوانية',
    'الناصرية',
    'العمارة',
    'الرمادي',
    'الفلوجة',
    'سامراء',
    'تكريت',
    'بيجي',
    'خانقين',
    'الدليم',
    'القائم'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const generateWhatsAppLink = (orderNum) => {
    const message = `مرحباً، أود تأكيد طلبي #${orderNum}\n\n📦 تفاصيل الطلب:\n${items
      .map((item) => `• ${item.name} (الكمية: ${item.quantity})`)
      .join('\n')}\n\n💰 الإجمالي: ${totalPrice.toLocaleString('ar-IQ')} د.ع\n\n👤 البيانات:\nالاسم: ${
      formData.fullName
    }\nالهاتف: ${formData.phone}\nالمحافظة: ${formData.governorate}\nالعنوان: ${formData.address}`;

    const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '9647700000000';
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // التحقق من البيانات
      if (
        !formData.fullName ||
        !formData.phone ||
        !formData.governorate ||
        !formData.address
      ) {
        alert('يرجى ملء جميع الحقول');
        setLoading(false);
        return;
      }

      if (items.length === 0) {
        alert('السلة فارغة');
        setLoading(false);
        return;
      }

      // محاكاة معالجة الطلب
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // توليد رقم الطلب
      const orderNum = `ORD-${Date.now()}`;
      setOrderNumber(orderNum);

      // حفظ الطلب (يمكن إرساله إلى خادم لاحقاً)
      const order = {
        orderNumber: orderNum,
        items: items,
        totalPrice: totalPrice,
        customer: formData,
        date: new Date().toLocaleString('ar-IQ'),
        status: 'pending'
      };

      console.log('Order:', order);

      // عرض نافذة النجاح
      setShowSuccess(true);

      // تفريغ السلة
      clearCart();

      // إعادة التوجيه بعد 3 ثوان
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (error) {
      alert('حدث خطأ: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // إذا كانت السلة فارغة
  if (items.length === 0 && !showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">السلة فارغة</h1>
          <p className="text-gray-400 mb-8">لا توجد منتجات في السلة</p>
          <button
            onClick={() => navigate('/shop')}
            className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-bold transition"
          >
            العودة للمتجر
          </button>
        </div>
      </div>
    );
  }

  // نافذة النجاح
  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-slate-800/50 border border-amber-500/20 rounded-lg p-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-amber-400 mb-4">تم تأكيد الطلب!</h1>
          <p className="text-gray-300 mb-2">رقم الطلب:</p>
          <p className="text-2xl font-bold text-white mb-6">{orderNumber}</p>

          <div className="bg-slate-900/50 rounded-lg p-4 mb-6 text-right">
            <p className="text-gray-400 text-sm mb-2">سيتم توصيل طلبك قريباً</p>
            <p className="text-amber-400 font-bold">الدفع عند الاستلام</p>
          </div>

          <div className="space-y-3">
            <a
              href={generateWhatsAppLink(orderNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition"
            >
              📱 تأكيد عبر WhatsApp
            </a>
            <button
              onClick={() => navigate('/')}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-lg transition"
            >
              العودة للرئيسية
            </button>
          </div>

          <p className="text-gray-400 text-sm mt-6">
            سيتم إعادة التوجيه تلقائياً خلال 3 ثوان...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-2">إتمام الطلب</h1>
          <p className="text-amber-50">أكمل بيانات التوصيل</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="md:col-span-2">
            <div className="bg-slate-800/50 border border-amber-500/20 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-amber-400 mb-6">بيانات التوصيل</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">
                    الاسم الكامل *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:outline-none transition"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">
                    رقم الهاتف *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:outline-none transition"
                    placeholder="+964 770 000 0000"
                  />
                </div>

                {/* Governorate */}
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">
                    المحافظة *
                  </label>
                  <select
                    name="governorate"
                    value={formData.governorate}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:outline-none transition"
                  >
                    <option value="">اختر المحافظة</option>
                    {governorates.map((gov) => (
                      <option key={gov} value={gov}>
                        {gov}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-bold text-gray-300 mb-2">
                    العنوان التفصيلي *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:outline-none transition resize-none"
                    placeholder="أدخل العنوان التفصيلي (الشارع، الحي، المبنى، إلخ)"
                  ></textarea>
                </div>

                {/* Payment Method Info */}
                <div className="bg-amber-500/20 border border-amber-500/50 rounded-lg p-4">
                  <p className="text-amber-400 font-bold mb-2">💰 طريقة الدفع</p>
                  <p className="text-gray-300 text-sm">الدفع عند الاستلام (Cash on Delivery)</p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-gray-600 text-white font-bold py-3 rounded-lg transition text-lg"
                >
                  {loading ? '⏳ جاري معالجة الطلب...' : '✓ تأكيد الطلب'}
                </button>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="md:col-span-1">
            <div className="bg-slate-800/50 border border-amber-500/20 rounded-lg p-6 sticky top-20">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">ملخص الطلب</h3>

              {/* Items */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {items.map((item) => {
                  const priceStr = item.price_range.split(' - ')[0].replace(/,/g, '');
                  const price = parseInt(priceStr) || 0;
                  const itemTotal = price * item.quantity;

                  return (
                    <div key={item.id} className="flex justify-between items-start pb-4 border-b border-gray-700">
                      <div className="flex-1">
                        <p className="text-white font-bold text-sm line-clamp-2">{item.name}</p>
                        <p className="text-gray-400 text-xs mt-1">الكمية: {item.quantity}</p>
                      </div>
                      <p className="text-amber-400 font-bold text-sm ml-2">
                        {itemTotal.toLocaleString('ar-IQ')} د.ع
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="border-t-2 border-amber-500/30 my-6"></div>

              {/* Total */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">الإجمالي:</span>
                  <span className="text-3xl font-bold text-amber-400">
                    {totalPrice.toLocaleString('ar-IQ')}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">د.ع (دينار عراقي)</p>
              </div>

              {/* Info */}
              <div className="bg-slate-900/50 rounded-lg p-4 mt-6 text-sm text-gray-400">
                <p className="mb-2">📦 عدد المنتجات: {items.length}</p>
                <p>🚚 التوصيل: مجاني</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
