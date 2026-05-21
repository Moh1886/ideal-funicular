# 🕊️ ذكرى طيبة (Blessed Remembrance)

أداة لإنشاء صفحات ذكرى للمتوفين تحتوي على القرآن الكريم والأدعية والأذكار.

## المميزات
- صفحة لكل متوفي برابط خاص: `yoursite.com/memorial.html?id=abc123`
- القرآن الكريم: الفاتحة، آية الكرسي، الإخلاص، الفلق، الناس (مع تشغيل الصوت)
- أدعية وأذكار مخصصة باسم المتوفي
- لوحة تحكم لإضافة وتعديل وحذف المتوفين
- دعم اللغتين العربية والإنجليزية
- مشاركة عبر واتساب ونسخ الرابط
- تصميم جمالي إسلامي ومتجاوب مع الجوال

## طريقة النشر على GitHub Pages

### 1. إنشاء مستودع على GitHub
- اذهب إلى https://github.com/new
- اختر اسم للمستودع (مثل `memorial`)
- اضغط Create repository

### 2. رفع الملفات
افتح Terminal/CMD في مجلد المشروع وشغّل:
```
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YourUsername/memorial.git
git push -u origin main
```

### 3. تفعيل GitHub Pages
- اذهب إلى Settings > Pages
- اختر source: main branch, /root folder
- اضغط Save
- الموقع سيكون: `https://YourUsername.github.io/memorial/`

## إعداد Firebase (مجاني)

### 1. إنشاء مشروع Firebase
1. اذهب إلى https://console.firebase.google.com
2. اضغط "Create a project" أو "إضافة مشروع"
3. اختر اسم للمشروع (مثل `memorial-app`)
4. عطل Google Analytics (اختياري)
5. اضغط Create project

### 2. تفعيل Firestore Database
1. من القائمة اليمنى اختر "Firestore Database"
2. اضغط "Create database"
3. اختر "Start in test mode" (للاختبار)
4. اختر موقع السيرفر (اختر الأقرب لك، مثلاً europe-west1)
5. اضغط "Enable"

### 3. تفعيل Authentication
- من القائمة اليمنى اختر "Authentication"
- اضغط "Get started"
- اختر "Sign-in method" > "Email/Password"
- فعّله وأضف بريد وكلمة سر للوحة التحكم

### 4. إعداد Firebase في المشروع
1. من القائمة اليمنى اختر "Project settings" (⚙️)
2. في "General" > "Your apps" اضغط "Web" (رمز الويب </>)
3. سجل التطبيق وانسخ الـ config object
4. افتح ملف `js/config.js` واستبدل القيم بالقيم الخاصة بك:
```js
const FIREBASE_CONFIG = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123..."
};
```

### 5. تعيين كلمة سر لوحة التحكم
1. اذهب إلى https://www.sha256hash.com/
2. اكتب كلمة السر اللي تبغاها (مثل `admin123`)
3. انسخ الـ SHA256 hash الناتج
4. افتح `js/config.js` واستبدل `ADMIN_PASSWORD_HASH` بالـ hash الجديد

### 6. تحديث قواعد Firestore (للأمان)
من قواعد Firestore، استبدل القواعد بـ:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /memorials/{document} {
      allow read: if true;
      allow write: if request.auth != null;
      allow delete: if request.auth != null;
    }
  }
}
```

### 7. أضف مستخدم Authentication
- في Firebase Console > Authentication > Users
- اضغط "Add user"
- أضف بريد إلكتروني وكلمة سر (هذه البريد وكلمة السر تستخدمها لدخول لوحة التحكم)

## طريقة الاستخدام
1. افتح الموقع: `https://YourUsername.github.io/memorial/`
2. اضغط "لوحة التحكم"
3. سجل دخولك بالبريد وكلمة السر (من Firebase Authentication)
4. أضف المتوفي بالاسم والتواريخ والصورة
5. احفظ وانسخ الرابط الخاص به
6. شارك الرابط مع الأهل والأصدقاء

## الهيكل
```
المشروع/
├── index.html        ← الصفحة الرئيسية
├── admin.html        ← لوحة التحكم
├── memorial.html     ← صفحة المتوفي
├── css/style.css     ← التصميم
├── js/
│   ├── config.js     ← إعدادات Firebase والترجمة
│   ├── firebase-data.js ← التعامل مع قاعدة البيانات
│   ├── admin.js      ← منطق لوحة التحكم
│   └── memorial.js   ← منطق صفحة المتوفي
└── README.md
```

## License
MIT
