/**
 * منبع واحد تنظیمات: لیست سایت‌ها و مقادیر پیش‌فرض
 * این فایل هم در content script و هم در popup لود می‌شود.
 * برای اضافه کردن یک سایت جدید: اینجا + matches در manifest.json
 * (و در صورت لاگین بودن صفحه، LOGIN_HOST_PATTERNS در content.js)
 */
const AUT_SITES = [
  { host: 'portal.aut.ac.ir', label: 'پورتال' },
  { host: 'courses.aut.ac.ir', label: 'سامانه دروس' },
  { host: 'internet.aut.ac.ir', label: 'اینترنت / وای‌فای' },
  { host: 'accounts.aut.ac.ir', label: 'حساب کاربری' },
  { host: 'webmail.aut.ac.ir', label: 'وب‌میل' },
  { host: 'lmshome.aut.ac.ir', label: 'LMS' },
];

// پیش‌فرض‌ها طوری‌اند که رفتار فعلی افزونه بدون هیچ تغییری حفظ شود
// (قابلیت پس‌زمینه روشن، همه‌ی سایت‌ها روشن)
const AUT_SETTINGS_DEFAULTS = {
  aut_bg_enabled: true,
  aut_sites_enabled: {}, // فقط سایت‌های خاموش‌شده با مقدار false ذخیره می‌شوند
};
