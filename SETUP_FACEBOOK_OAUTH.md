# إعداد Facebook OAuth 🔐

هذا الدليل يشرح كيفية تثبيت وتكوين Facebook Login في التطبيق.

## الخطوة 1: إنشاء تطبيق Facebook

1. انتقل إلى [Facebook Developers](https://developers.facebook.com)
2. اضغط على **"My Apps"** ثم **"Create App"**
3. اختر **"Consumer"** كنوع التطبيق
4. ملء البيانات:
   - **App Name**: مستشار الستوكات
   - **App Contact Email**: your-email@example.com
   - **App Purpose**: اختر الفئة المناسبة
5. اضغط **"Create App"**

## الخطوة 2: إضافة Facebook Login

1. في لوحة التحكم، اضغط على **"+ Add Product"**
2. ابحث عن **"Facebook Login"** واضغط **"Set Up"**
3. اختر **"Web"** كمنصة

## الخطوة 3: الحصول على App ID و App Secret

1. في القائمة اليسرى، اضغط على **Settings > Basic**
2. ستجد:
   - **App ID** (معرف التطبيق)
   - **App Secret** (سر التطبيق)

## الخطوة 4: تكوين Redirect URIs

1. اضغط على **Facebook Login > Settings**
2. في قسم **Valid OAuth Redirect URIs**، أضف:
   ```
   http://localhost:3000/auth/facebook/callback
   ```
3. اضغط **Save Changes**

## الخطوة 5: إضافة البيانات إلى .env

افتح ملف `.env` في جذر المشروع وأضف:

```env
VITE_FACEBOOK_APP_ID=YOUR_APP_ID_HERE
VITE_FACEBOOK_APP_SECRET=YOUR_APP_SECRET_HERE
VITE_FACEBOOK_REDIRECT_URI=http://localhost:3000/auth/facebook/callback
```

**مثال:**
```env
VITE_FACEBOOK_APP_ID=1234567890123456
VITE_FACEBOOK_APP_SECRET=abc123def456ghi789jkl012mno345pqr
VITE_FACEBOOK_REDIRECT_URI=http://localhost:3000/auth/facebook/callback
```

## الخطوة 6: تشغيل التطبيق

```bash
# تأكد من أنك في مجلد المشروع
cd /home/ubuntu/iraqi-stock-advisor

# شغل خادم التطوير
pnpm dev
```

## الخطوة 7: اختبار Facebook Login

1. افتح التطبيق على `http://localhost:3000`
2. اضغط على **"تسجيل الدخول"**
3. اضغط على **"تسجيل دخول عبر Facebook"**
4. سيتم نقلك إلى صفحة Facebook للمصادقة
5. بعد الموافقة، ستعود إلى التطبيق وسيتم تسجيل دخولك

## استكشاف الأخطاء

### خطأ: "Invalid OAuth Redirect URI"
- تأكد من أن الـ URI في `.env` يطابق تماماً ما هو مدرج في Facebook Developers
- تأكد من عدم وجود مسافات إضافية

### خطأ: "App Not Set Up"
- تأكد من أنك أضفت Facebook Login كمنتج
- تأكد من أن التطبيق في وضع Development

### الخطأ: "Invalid App ID"
- تأكد من نسخ App ID بشكل صحيح
- تأكد من أن المتغير في `.env` هو `VITE_FACEBOOK_APP_ID` (بدون مسافات)

## المتغيرات المتاحة

| المتغير | الوصف |
|--------|--------|
| `VITE_FACEBOOK_APP_ID` | معرف تطبيق Facebook |
| `VITE_FACEBOOK_APP_SECRET` | سر تطبيق Facebook |
| `VITE_FACEBOOK_REDIRECT_URI` | رابط إعادة التوجيه بعد المصادقة |

## الأمان ⚠️

- **لا تشارك** `VITE_FACEBOOK_APP_SECRET` مع أحد
- **لا تضع** ملف `.env` على GitHub
- استخدم متغيرات بيئة مختلفة للإنتاج

## المراجع

- [Facebook Login Documentation](https://developers.facebook.com/docs/facebook-login)
- [OAuth 2.0 Specification](https://tools.ietf.org/html/rfc6749)

---

إذا واجهت أي مشاكل، تأكد من:
1. ✅ App ID و App Secret صحيحين
2. ✅ Redirect URI مسجل في Facebook Developers
3. ✅ ملف `.env` موجود وفي الموقع الصحيح
4. ✅ خادم التطوير يعمل على المنفذ 3000
