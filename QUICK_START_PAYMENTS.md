# 🚀 دليل سريع لتفعيل الدفع

## ✅ تم إضافة جميع بوابات الدفع!

### الخطوة 1: سجل في Stripe (10 دقائق)
```
https://dashboard.stripe.com/register
```

### الخطوة 2: احصل على المفاتيح
```
Dashboard > Developers > API Keys
انسخ:
- Secret key (sk_test_...)
- Publishable key (pk_test_...)
```

### الخطوة 3: أضف المفاتيح في .env
```bash
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx
```

### الخطوة 4: شغل المشروع
```bash
npm run dev
```

### الخطوة 5: اختبر الدفع
```
1. افتح: http://localhost:3000/pricing
2. اختر خطة
3. استخدم بطاقة اختبار: 4242 4242 4242 4242
```

## 🎉 مبروك! الدفع يعمل الآن

راجع PAYMENT_SETUP.md للتفاصيل الكاملة
