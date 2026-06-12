# مستشار الستوكات العراقي 🏪

تطبيق ويب حديث لتجارة الستوكات والمنتجات في السوق العراقي.

## المميزات ✨

- ✅ واجهة مستخدم حديثة وسهلة الاستخدام
- ✅ دعم كامل للعربية (RTL Layout)
- ✅ نظام المتجر مع عرض المنتجات
- ✅ **نظام سلة التسوق الكامل** مع Zustand
- ✅ **نظام إدارة المستخدمين** والجلسات
- ✅ **تسجيل دخول عبر Facebook OAuth**
- ✅ نظام الاستشارات المتخصصة
- ✅ تصميم ديناميكي مع Tailwind CSS
- ✅ أداء عالي مع Vite

## التكنولوجيا المستخدمة 🛠️

- **Frontend**: React 18
- **State Management**: Zustand
- **Styling**: Tailwind CSS 3
- **Routing**: React Router 6
- **Build Tool**: Vite 5
- **Authentication**: Facebook OAuth 2.0
- **Language**: JavaScript (ES6+)

## البدء السريع 🚀

### المتطلبات
- Node.js 16+
- pnpm أو npm

### التثبيت

```bash
# استنساخ المشروع
git clone <repository-url>
cd iraqi-stock-advisor

# تثبيت المكتبات
pnpm install

# إنشاء ملف .env (موجود بالفعل)
# قم بتعديل القيم حسب احتياجاتك
```

### التكوين

#### Facebook OAuth Setup

1. اتبع الخطوات في [SETUP_FACEBOOK_OAUTH.md](./SETUP_FACEBOOK_OAUTH.md)
2. احصل على `App ID` و `App Secret`
3. أضفها إلى ملف `.env`:

```env
VITE_FACEBOOK_APP_ID=your_app_id_here
VITE_FACEBOOK_APP_SECRET=your_app_secret_here
VITE_FACEBOOK_REDIRECT_URI=http://localhost:3000/auth/facebook/callback
```

#### TikTok OAuth Setup

قيد الانتظار للموافقة من TikTok. سيتم التحديث عند الحصول على الموافقة.

### التشغيل

```bash
# تشغيل خادم التطوير
pnpm dev

# سيتم فتح التطبيق على http://localhost:3000
```

### البناء للإنتاج

```bash
# بناء النسخة الإنتاجية
pnpm build

# معاينة النسخة الإنتاجية
pnpm preview
```

## هيكل المشروع 📁

```
iraqi-stock-advisor/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # شريط التنقل مع السلة
│   │   ├── Cart.jsx            # مكون سلة التسوق
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx            # صفحة المتجر
│   │   ├── Auth.jsx            # صفحة المصادقة
│   │   └── Consulting.jsx
│   ├── store/
│   │   ├── cartStore.js        # Zustand store للسلة
│   │   └── userStore.js        # Zustand store للمستخدم
│   ├── data/
│   │   └── products.json       # بيانات المنتجات
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env                        # متغيرات البيئة
├── .env.example                # مثال على متغيرات البيئة
├── SETUP_FACEBOOK_OAUTH.md     # دليل تثبيت Facebook OAuth
├── package.json
└── README.md
```

## الصفحات الرئيسية 📄

### 1. الرئيسية (Home)
- عرض البطل (Hero Section)
- شرح كيفية العمل
- المنتجات المميزة
- دعوة للعمل (CTA)

### 2. المتجر (Shop)
- عرض جميع المنتجات
- تصفية حسب الفئات
- البحث عن المنتجات
- بطاقات منتجات جميلة
- أزرار "أضف للسلة" و "التفاصيل"

### 3. المصادقة (Auth)
- تسجيل دخول بالبريد الإلكتروني
- إنشاء حساب جديد
- **تسجيل دخول عبر Facebook**
- تسجيل دخول عبر TikTok (قريباً)

### 4. الاستشارات (Consulting)
- نموذج طلب استشارة
- عرض الفوائد
- معلومات التواصل

## نظام سلة التسوق 🛒

### المميزات:
- ✅ إضافة/إزالة المنتجات
- ✅ تحديث الكميات
- ✅ حساب الإجمالي بالدينار العراقي
- ✅ حفظ السلة في التخزين المحلي (LocalStorage)
- ✅ عرض السلة في شريط التنقل

### الاستخدام:
```javascript
import { useCartStore } from '../store/cartStore';

// في المكون
const addItem = useCartStore((state) => state.addItem);
const items = useCartStore((state) => state.items);
const getTotalPrice = useCartStore((state) => state.getTotalPrice);

// إضافة منتج
addItem(product);

// الحصول على الإجمالي
const total = getTotalPrice();
```

## نظام إدارة المستخدمين 👤

### المميزات:
- ✅ تسجيل دخول/خروج
- ✅ إنشاء حساب جديد
- ✅ Facebook OAuth Integration
- ✅ حفظ بيانات المستخدم
- ✅ إدارة الجلسات

### الاستخدام:
```javascript
import { useUserStore } from '../store/userStore';

// في المكون
const login = useUserStore((state) => state.login);
const logout = useUserStore((state) => state.logout);
const user = useUserStore((state) => state.user);
const isAuthenticated = useUserStore((state) => state.isAuthenticated);

// تسجيل دخول
login(userData, token);

// تسجيل خروج
logout();
```

## المنتجات 🛍️

يتم عرض 10 منتجات مختلفة من فئات متعددة:
- إلكترونيات وإكسسوارات
- عناية وتجميل
- المنزل والمطبخ
- أزياء وإكسسوارات
- متفرقات وديكور

## الخطوات التالية 📋

- [ ] إضافة نظام الدفع (Stripe/PayPal)
- [ ] إضافة صفحة تفاصيل المنتج
- [ ] إضافة نظام التقييمات والتعليقات
- [ ] إضافة نظام الإشعارات
- [ ] إضافة نظام الطلبات والتتبع
- [ ] تحسين الأداء والـ SEO
- [ ] إضافة API backend

## المساهمة 🤝

نرحب بالمساهمات! يرجى:
1. عمل Fork للمشروع
2. إنشاء فرع جديد (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push للفرع (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## الترخيص 📜

هذا المشروع مرخص تحت MIT License - انظر ملف LICENSE للتفاصيل.

## التواصل 📧

للأسئلة والاستفسارات:
- البريد الإلكتروني: info@advisor.iq
- الهاتف: +964 770 000 0000

---

تم بناء هذا المشروع بـ ❤️ لخدمة السوق العراقي
