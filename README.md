# منصة الطلاب - University Student Platform

منصة رقمية لمشاركة الامتحانات والملفات الدراسية بين طلاب الجامعة.

## المميزات

- 📚 رفع وتصفح الملفات الدراسية (امتحانات، تلخيصات، محاضرات)
- 👥 نظام المستخدمين مع صلاحيات متعددة (طالب، مشرف، مدير)
- ⭐ نظام التقييم والتحميل
- 🎯 نظام النقاط والإنجازات
- 🔔 الإشعارات
- 📧 إرسال إيميلات تلقائية
- 🗂️ تنظيم الملفات حسب المواد
- 🔍 البحث والفلترة المتقدمة
- 📱 تصميم متجاوب (موبايل + ديسكتوب)
- 🌙 الوضع الليلي

## التقنيات المستخدمة

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **SQLite** - قاعدة بيانات محلية
- **Nodemailer** - إرسال الإيميلات
- **Shadcn/ui** - UI components

## متطلبات التشغيل

- Node.js 18 أو أحدث
- npm أو yarn

## التثبيت المحلي (للتطوير)

1. استنساخ المشروع:
```bash
git clone <repository-url>
cd university-student-platform
```

2. تثبيت الحزم:
```bash
npm install
```

3. إنشاء ملف `.env`:
```bash
cp .env.example .env
```

4. تعديل ملف `.env` بالإعدادات المناسبة

5. تشغيل المشروع:
```bash
npm run dev
```

6. افتح المتصفح على `http://localhost:3000`

7. عند فتح الموقع لأول مرة، ستظهر صفحة التثبيت `/install`

## التثبيت على cPanel

راجع ملف [CPANEL_INSTALLATION.md](./CPANEL_INSTALLATION.md) للحصول على دليل مفصل.

## الهيكل الأساسي

```
/app                    # صفحات Next.js
  /api                 # API routes
  /admin               # لوحة تحكم الأدمن
  /install             # صفحة التثبيت
/components            # مكونات React
  /ui                  # مكونات UI الأساسية
  /admin               # مكونات لوحة التحكم
/lib                   # وظائف مساعدة
  db.ts                # وظائف قاعدة البيانات
  auth.ts              # نظام المصادقة
  email.ts             # وظائف البريد الإلكتروني
/scripts               # سكربتات SQL
/public/uploads        # الملفات المرفوعة
/data                  # قاعدة البيانات SQLite
```

## الأدوار والصلاحيات

### Super Admin (مدير عام)
- جميع صلاحيات الأدمن
- إدارة إعدادات المنصة
- إدارة المشرفين

### Admin (مشرف)
- مراجعة وقبول/رفض الملفات
- إدارة المستخدمين
- مشاهدة الإحصائيات

### Student (طالب)
- رفع الملفات
- تحميل وتقييم الملفات
- تصفح المحتوى

## البريد الإلكتروني

لتفعيل إرسال الإيميلات، يجب إعداد SMTP في ملف `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@yourdomain.com
```

**ملاحظة:** إذا كنت تستخدم Gmail، يجب إنشاء App Password من إعدادات الحساب.

## الأمان

- كلمات المرور مشفرة باستخدام bcrypt
- الجلسات محمية بـ HTTP-only cookies
- فحص الصلاحيات على مستوى API
- تحقق من أنواع الملفات المرفوعة
- حماية من SQL injection

## المساهمة

نرحب بالمساهمات! يرجى:

1. Fork المشروع
2. إنشاء branch للميزة الجديدة
3. Commit التغييرات
4. Push إلى البranch
5. فتح Pull Request

## الدعم

للمشاكل والاستفسارات، يرجى فتح Issue في GitHub.

## الترخيص

MIT License - راجع ملف LICENSE للتفاصيل.
