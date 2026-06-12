import { useState } from 'react';

export default function Consulting() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Consultation request:', formData);
    alert('تم إرسال طلب الاستشارة بنجاح!');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <section className="bg-gradient-to-r from-amber-600 to-amber-500 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-2">الاستشارات</h1>
          <p className="text-amber-50">احصل على استشارة متخصصة من خبرائنا</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side - Info */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                لماذا تحتاج استشارة؟
              </span>
            </h2>
            <div className="space-y-6">
              {[
                {
                  icon: '📊',
                  title: 'تحليل السوق',
                  description: 'فهم عميق لاتجاهات السوق والفرص المتاحة'
                },
                {
                  icon: '💼',
                  title: 'خطط عمل مخصصة',
                  description: 'استراتيجيات مصممة خصيصاً لاحتياجاتك'
                },
                {
                  icon: '🎯',
                  title: 'تحقيق الأهداف',
                  description: 'دعم متخصص لتحقيق أهدافك التجارية'
                },
                {
                  icon: '🚀',
                  title: 'النمو المستدام',
                  description: 'نصائح لضمان نمو مستدام وآمن'
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="text-3xl">{item.icon}</div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-slate-800/50 border border-amber-500/20 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-amber-400 mb-6">اطلب استشارة الآن</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none transition"
                  placeholder="أدخل اسمك"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none transition"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none transition"
                  placeholder="+964..."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-300 mb-2">
                  رسالتك
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full bg-slate-900/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none transition resize-none"
                  placeholder="اخبرنا عن احتياجاتك..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-lg transition"
              >
                إرسال طلب الاستشارة
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
