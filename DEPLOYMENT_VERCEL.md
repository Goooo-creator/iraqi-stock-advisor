# نشر التطبيق على Vercel 🚀

هذا الدليل يشرح كيفية نشر تطبيق React/Vite على Vercel بخطوات سهلة.

## المتطلبات ✅

- حساب GitHub (لديك بالفعل: goooo-creator.github.io)
- حساب Vercel (مجاني)
- Git مثبت على جهازك

---

## الخطوة 1: إعداد GitHub Repository

### 1.1 إنشاء repository جديد على GitHub

1. انتقل إلى [GitHub](https://github.com)
2. اضغط على **"+"** في الزاوية العلوية اليسرى
3. اختر **"New repository"**
4. ملء البيانات:
   - **Repository name**: `iraqi-stock-advisor`
   - **Description**: مستشار الستوكات العراقي - متجر إلكتروني
   - **Visibility**: اختر **Public** (لتتمكن Vercel من الوصول إليه)
5. اضغط **"Create repository"**

### 1.2 رفع الكود إلى GitHub

في مجلد المشروع، قم بتنفيذ الأوامر التالية:

```bash
# الانتقال إلى مجلد المشروع
cd /home/ubuntu/iraqi-stock-advisor

# تهيئة git
git init

# إضافة الملفات
git add .

# إنشاء commit أول
git commit -m "Initial commit: Iraqi Stock Advisor App"

# إضافة remote repository
git remote add origin https://github.com/goooo-creator/iraqi-stock-advisor.git

# رفع الكود
git branch -M main
git push -u origin main
```

**ملاحظة:** استبدل `goooo-creator` باسم مستخدمك على GitHub.

---

## الخطوة 2: إنشاء حساب Vercel

1. انتقل إلى [Vercel](https://vercel.com)
2. اضغط **"Sign Up"**
3. اختر **"Continue with GitHub"**
4. وافق على الأذونات
5. أكمل إعداد الحساب

---

## الخطوة 3: نشر التطبيق على Vercel

### 3.1 ربط Repository

1. بعد تسجيل الدخول إلى Vercel، اضغط على **"Add New..."**
2. اختر **"Project"**
3. اضغط **"Import Git Repository"**
4. ابحث عن `iraqi-stock-advisor` واختره
5. اضغط **"Import"**

### 3.2 تكوين المشروع

ستظهر صفحة التكوين:

1. **Framework Preset**: اختر **"Vite"**
2. **Build Command**: يجب أن يكون تلقائياً: `npm run build`
3. **Output Directory**: يجب أن يكون تلقائياً: `dist`
4. **Install Command**: يجب أن يكون تلقائياً: `npm install`

### 3.3 إضافة متغيرات البيئة

في قسم **"Environment Variables"**، أضف المتغيرات التالية:

```
VITE_FACEBOOK_APP_ID = your_app_id
VITE_FACEBOOK_APP_SECRET = your_app_secret
VITE_FACEBOOK_REDIRECT_URI = https://your-domain.vercel.app/auth/facebook/callback
VITE_WHATSAPP_NUMBER = 9647714227924
VITE_API_BASE_URL = https://your-domain.vercel.app/api
```

**مثال:**
```
VITE_FACEBOOK_APP_ID = 1234567890123456
VITE_FACEBOOK_APP_SECRET = abc123def456ghi789jkl012mno345pqr
VITE_FACEBOOK_REDIRECT_URI = https://iraqi-stock-advisor.vercel.app/auth/facebook/callback
VITE_WHATSAPP_NUMBER = 9647714227924
VITE_API_BASE_URL = https://iraqi-stock-advisor.vercel.app/api
```

### 3.4 النشر

اضغط **"Deploy"** وانتظر انتهاء النشر (عادة 2-3 دقائق).

---

## الخطوة 4: تحديث Facebook OAuth

بعد أن تحصل على رابط Vercel (مثل: `https://iraqi-stock-advisor.vercel.app`)، قم بـ:

1. انتقل إلى [Facebook Developers](https://developers.facebook.com)
2. اختر تطبيقك
3. اضغط **Facebook Login > Settings**
4. أضف الرابط الجديد في **Valid OAuth Redirect URIs**:
   ```
   https://iraqi-stock-advisor.vercel.app/auth/facebook/callback
   ```
5. اضغط **Save Changes**

---

## الخطوة 5: التحقق من النشر

1. افتح رابط Vercel الخاص بك
2. اختبر جميع الميزات:
   - ✅ الملاحة
   - ✅ إضافة المنتجات للسلة
   - ✅ الذهاب للـ Checkout
   - ✅ إتمام الطلب
   - ✅ رابط WhatsApp

---

## الخطوة 6: تحديثات مستقبلية

عندما تريد تحديث التطبيق:

```bash
# قم بالتعديلات المطلوبة

# أضف الملفات
git add .

# أنشئ commit
git commit -m "تحديث: وصف التحديث"

# ارفع إلى GitHub
git push origin main
```

Vercel سيقوم تلقائياً بـ:
- كشف التحديث
- بناء النسخة الجديدة
- نشرها على الإنترنت

---

## استكشاف الأخطاء

### خطأ: "Build Failed"
- تأكد من أن جميع المتغيرات البيئية مضافة
- تأكد من أن `package.json` صحيح
- تحقق من السجلات في Vercel Dashboard

### خطأ: "Facebook OAuth Not Working"
- تأكد من تحديث Redirect URI في Facebook Developers
- تأكد من أن `VITE_FACEBOOK_APP_ID` صحيح
- امسح cache المتصفح وحاول مجدداً

### خطأ: "WhatsApp Link Not Working"
- تأكد من أن `VITE_WHATSAPP_NUMBER` يبدأ بـ 964 (رمز العراق)
- تأكد من أن الرقم صحيح

---

## الرابط النهائي

بعد النشر، سيكون التطبيق متاحاً على:
```
https://iraqi-stock-advisor.vercel.app
```

---

## المراجع

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)
- [GitHub Push](https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository)

---

## ملاحظات أمان ⚠️

- **لا تشارك** `VITE_FACEBOOK_APP_SECRET` مع أحد
- استخدم Vercel Environment Variables (آمنة)
- **لا تضع** ملف `.env` على GitHub
- تأكد من أن `.gitignore` يحتوي على `.env`

---

**تم! التطبيق الآن منشور على الإنترنت! 🎉**
