# نشر سريع على Vercel ⚡

دليل مختصر لنشر التطبيق في 5 دقائق!

---

## الخطوات السريعة

### 1️⃣ رفع الكود إلى GitHub

```bash
cd /home/ubuntu/iraqi-stock-advisor

git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/goooo-creator/iraqi-stock-advisor.git
git branch -M main
git push -u origin main
```

### 2️⃣ إنشاء حساب Vercel

- انتقل إلى https://vercel.com
- اضغط "Sign Up"
- اختر "Continue with GitHub"

### 3️⃣ نشر المشروع

- في Vercel، اضغط "Add New Project"
- اختر `iraqi-stock-advisor`
- اضغط "Import"
- في الإعدادات:
  - **Framework**: Vite
  - **Build Command**: `npm run build`
  - **Output Directory**: `dist`

### 4️⃣ إضافة متغيرات البيئة

في Vercel Dashboard، أضف:

```
VITE_FACEBOOK_APP_ID = your_app_id
VITE_FACEBOOK_APP_SECRET = your_app_secret
VITE_FACEBOOK_REDIRECT_URI = https://your-domain.vercel.app/auth/facebook/callback
VITE_WHATSAPP_NUMBER = 9647714227924
VITE_API_BASE_URL = https://your-domain.vercel.app/api
```

### 5️⃣ اضغط Deploy

انتظر 2-3 دقائق وسيكون التطبيق مباشراً! 🎉

---

## الرابط النهائي

```
https://iraqi-stock-advisor.vercel.app
```

---

## تحديثات مستقبلية

```bash
git add .
git commit -m "تحديث: وصف التحديث"
git push origin main
```

Vercel سيقوم بالنشر تلقائياً! ✅

---

**للمزيد من التفاصيل، اقرأ: DEPLOYMENT_VERCEL.md**
