# Erg Chebbi Luxury — README عربي

هذا المشروع مبني بـ:
- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Motion for React
- Supabase-ready API routes

## ما الذي يوجد داخل المشروع
- صفحة رئيسية فاخرة وقوية
- 4 لغات: English / Español / Français / العربية
- عروض جاهزة للبيع
- نموذج حجز تفاعلي مع تقدير سعر مباشر
- تحويل مباشر إلى WhatsApp بعد الحجز
- بطاقات دفع متعددة جاهزة لروابطك النهائية
- تتبع جلسات الزوار وحفظ الطلبات داخل قاعدة البيانات عند ربط Supabase
- روابط TikTok / Instagram / Facebook / WhatsApp مدمجة

## التشغيل محليًا
```bash
npm install
npm run dev
```
ثم افتح:
```bash
http://localhost:3000
```

## النشر المجاني
### 1) GitHub
ارفع المشروع كاملًا إلى Repository جديد.

### 2) Vercel
- سجل الدخول بحساب GitHub
- Import Project
- اختر هذا المشروع
- Deploy

## قاعدة البيانات المجانية
استعمل Supabase:
1. أنشئ مشروعًا جديدًا
2. افتح SQL Editor
3. الصق محتوى الملف:
```bash
supabase/schema.sql
```
4. أضف مفاتيح Supabase داخل متغيرات البيئة في Vercel

## متغيرات البيئة المطلوبة
انسخ `.env.example` إلى `.env.local` ثم أضف القيم:
```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_PAYMENT_STRIPE_URL=
NEXT_PUBLIC_PAYMENT_PAYPAL_URL=
NEXT_PUBLIC_PAYMENT_CMI_URL=
NEXT_PUBLIC_PAYMENT_BANK_URL=
```

## الصور الحالية
المشروع يستعمل صورًا حقيقية من الإنترنت كحل جاهز وسريع.
لاحقًا يمكنك استبدالها بصورك الخاصة من خلال الملف:
```bash
content/config.ts
```
قسم:
```ts
images
```

## تعديل روابط السوشيال
من الملف:
```bash
content/config.ts
```

## أين يتم تخزين الحجوزات؟
عند تفعيل Supabase:
- `booking_requests`
- `contact_messages`
- `visitor_sessions`

## ملاحظة مهمة
بدون Supabase سيعمل الموقع بصريًا بالكامل ونموذج الحجز سيفتح WhatsApp،
لكن التخزين في قاعدة البيانات لن يتم إلا بعد ربط المفاتيح.
