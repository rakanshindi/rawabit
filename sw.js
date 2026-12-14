// تطبيق شركة غسان القابضة: ملف بسيط يخلي الجوال يعتبر الموقع تطبيق قابل للتثبيت (بدون حفظ نسخ قديمة)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
