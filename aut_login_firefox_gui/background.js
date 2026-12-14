chrome.runtime.onStartup.addListener(() => {
  // اگر کاربر قابلیت پس‌زمینه را خاموش کرده یا ورود در سایت اینترنت را
  // غیرفعال کرده باشد، اصلاً پنجره‌ای باز نمی‌کنیم (چون content.js هم
  // روی آن سایت کاری نمی‌کند و پنجره بی‌فایده باز و بسته می‌شد).
  chrome.storage.local.get({ aut_bg_enabled: true, aut_sites_enabled: {} }, (settings) => {
    if (!settings.aut_bg_enabled) return;
    if (settings.aut_sites_enabled['internet.aut.ac.ir'] === false) return;

    // باز کردن صفحه در یک پنجره مجزا و کوچک شده
    chrome.windows.create({
        url: "https://internet.aut.ac.ir/",
        type: "normal",
        state: "minimized", // پنجره به نوار وظیفه می‌رود و جلوی چشم نمی‌آید
        focused: false      // مانع از پریدن فوکوس به پنجره جدید می‌شود
    }, (window) => {
        // بستن پنجره پس از ۷ ثانیه (فرصت کافی برای اجرای content.js)
        setTimeout(() => {
            if (window.id) {
                chrome.windows.remove(window.id);
            }
        }, 7000);
    });
  });
});
