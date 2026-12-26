/* إعدادات فوري: الملف الوحيد الذي تعدّله */
var CONFIG = {
  api: "https://script.google.com/macros/s/AKfycbwhsLItNwre4l9Dfg3XP114D9okCQ8crEUgo17Ib7V0kObDLBWBfdE60Mx_0KKQuqzj/exec",          // رابط Google Apps Script الخاص بفوري، وينتهي بـ /exec
  price: 1,         // أجرة التوصيل بالدينار (مكان واحد)
  extra: 0.5,       // زيادة كل مكان إضافي في الطلب نفسه
  support: "",      // رقم هاتف خدمة الزبائن، مثال "0791234567". فارغ: لا يظهر زر الاتصال
  zone: "أبو علندا",
  push: ""          // معرّف تطبيق OneSignal لإشعارات الكباتن (App ID، وليس المفتاح السري)
};
