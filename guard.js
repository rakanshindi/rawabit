/* شركة غسان القابضة — ملف مشترك لكل المواقع:
   1) منع الإضافة والتعديل والحذف لما ما يكون فيه نت (مع شريط أحمر فوق)
   2) داخل التطبيق فقط (كل المواقع ما عدا صفحة المربعات): أزرار 🏠 الرئيسية و ➕ / ➖ تكبير وتصغير الصفحة
   3) تحديث تلقائي: لو انرفعت نسخة أحدث من الموقع يحدّث نفسه، ولو فيه شي مفتوح يطلع شريط بس */
(function () {
  if (window.GHGuard) return;
  var HOME = "/rawabit/";
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  var isHome = location.pathname.toLowerCase().indexOf("/rawabit") === 0;

  /* ---------- الاتصال ---------- */
  var online = navigator.onLine !== false;
  var listeners = [];
  function setOnline(v) {
    if (v === online) return;
    online = v;
    paintBar();
    listeners.forEach(function (f) { try { f(online); } catch (e) {} });
  }
  var pinging = false;
  function ping() {
    if (pinging) return;
    if (navigator.onLine === false) { setOnline(false); return; }
    pinging = true;
    var done = false;
    var t = setTimeout(function () { if (!done) { done = true; pinging = false; setOnline(false); } }, 7000);
    fetch(HOME + "ping.txt?t=" + Date.now(), { cache: "no-store" }).then(function (r) {
      if (done) return; done = true; clearTimeout(t); pinging = false; setOnline(true);
    }).catch(function () {
      if (done) return; done = true; clearTimeout(t); pinging = false; setOnline(false);
    });
  }
  window.addEventListener("online", ping);
  window.addEventListener("offline", function () { setOnline(false); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") ping(); });
  setInterval(function () { if (document.visibilityState === "visible") ping(); }, 15000);

  /* ---------- الشريط الأحمر والرسائل ---------- */
  var css =
    "#ghOff{position:fixed;top:0;left:0;right:0;z-index:2147483000;background:#c0392b;color:#fff;text-align:center;font:600 14px/1.5 -apple-system,Tahoma,Arial,sans-serif;padding:8px 10px;padding-top:calc(8px + env(safe-area-inset-top));direction:rtl;box-shadow:0 2px 8px rgba(0,0,0,.25)}" +
    "#ghToast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483001;max-width:92vw;background:#3a2e17;color:#fff;border-radius:14px;padding:11px 16px;font:600 15px/1.5 -apple-system,Tahoma,Arial,sans-serif;direction:rtl;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.3)}" +
    "#ghToast.bad{background:#c0392b}#ghToast.ok{background:#2e7d32}" +
    "#ghUpd{position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147482998;max-width:94vw;border:0;border-radius:22px;background:#1f5c57;color:#fff;font:700 15px/1.4 -apple-system,Tahoma,Arial,sans-serif;padding:11px 18px;direction:rtl;cursor:pointer;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.35)}" +
    "html.gh-off .gh-w{opacity:.45!important}" +
    "#ghBar{position:fixed;left:8px;bottom:calc(90px + env(safe-area-inset-bottom));z-index:2147482999;display:flex;flex-direction:column;gap:6px;direction:rtl}" +
    "#ghBar button{width:42px;height:42px;border-radius:50%;border:1px solid #e5d6ac;background:rgba(255,253,247,.94);color:#8a6414;font:700 20px/1 -apple-system,Arial,sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.18);cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}" +
    "#ghBar button:active{transform:scale(.92)}" + tint();
  // أزرار كل موقع بلون الموقع نفسه (صفحة المربعات تبقى على لونها)
  function tint() {
    var p = location.pathname.toLowerCase(), c =
      p.indexOf("/ghassan1") === 0 ? ["#a77c1c", "#fffdf7"] :
      p.indexOf("/asasi/akar") === 0 ? ["var(--acc,#2dd4bf)", "#04201d"] :
      p.indexOf("/asasi") === 0 ? ["var(--pri,#1f5c57)", "var(--priInk,#fff)"] : null;
    return c ? "#ghBar button{background:" + c[0] + ";color:" + c[1] + ";border:1.5px solid rgba(255,255,255,.75)}#ghBar svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}" : "";
  }
  function addCss() {
    if (document.getElementById("ghGuardCss")) return;
    var st = document.createElement("style"); st.id = "ghGuardCss"; st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }
  function paintBar() {
    if (!document.body) return;
    addCss();
    document.documentElement.classList.toggle("gh-off", !online);
    var b = document.getElementById("ghOff");
    if (!online) {
      if (!b) {
        b = document.createElement("div"); b.id = "ghOff"; b.setAttribute("role", "alert");
        b.textContent = "⚠️ ما فيه اتصال بالإنترنت — ما تقدر تضيف أو تعدل أو تحذف لين يرجع النت";
        document.body.appendChild(b);
      }
    } else if (b) {
      b.remove();
      toast("✅ رجع الاتصال", "ok");
    }
  }
  var toastT = null;
  function toast(msg, kind, ms) {
    if (!document.body) return;
    addCss();
    var t = document.getElementById("ghToast");
    if (!t) { t = document.createElement("div"); t.id = "ghToast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.className = kind || ""; t.textContent = msg;
    clearTimeout(toastT);
    toastT = setTimeout(function () { if (t) t.remove(); }, ms || 3500);
  }

  /* ---------- منع أزرار الإضافة والتعديل بدون نت ---------- */
  // أزرار ما تغيّر شي (تصدير، عرض، إغلاق...) تبقى شغالة
  var SAFE = /(تصدير|كشف|تنزيل|نسخة Excel|مشاركة|صور PDF|إكسل الضريبة|إكسل للعهدة|إكسل لأساسي|تحميل الفاتورة|نسخ الرسالة|إغلاق|إلغاء|خروج|دخول|مسح الفلتر|مسح القيمة|مسح المبلغ|تفعيل الإشعارات|فعّلتها|حاول مرة)/;
  var WRITE = /(حفظ|إضافة|اضافة|أضف|إرفاق|تعديل|حذف|إزالة|مسح|اعتماد|اعتمد|رفض|استيراد|سحب|رفع|إقفال|إعادة فتح|فتح المشروع|دمج|بيع|تبديل|إرسال|أقر|تم السداد|تم الاسترداد|استرداد|مسدد|تراجع|إنشاء|طلب توقيع|إيقاف|تغيير|تقسيم|توزيع|تم الاستلام|انتظار الدفعة|تسجيل جديد|تسجيل$|إعادة كمحتجز|إرجاع|نقل|تحديث|✏|✎|🗑|📎|🔓|🔒|➕|^\+|^＋|^✓ |✕ رفض|❌|☁)/;
  function labelOf(el) {
    var t = (el.innerText || el.textContent || el.value || "").replace(/\s+/g, " ").trim();
    if (!t) t = el.getAttribute("title") || el.getAttribute("aria-label") || "";
    return t;
  }
  function isWrite(el) {
    if (!el || el.closest("#ghBar,#ghOff,#ghToast,#pushGate")) return false;
    if (el.hasAttribute("data-gh-safe")) return false;
    if (el.hasAttribute("data-gh-write")) return true;
    var t = labelOf(el);
    if (!t || t.length > 60) return false;
    if (SAFE.test(t)) return false;
    return WRITE.test(t);
  }
  function blockIfOffline(e) {
    if (online) return;
    var el = e.target && e.target.closest && e.target.closest("button,a,label,[role=button],input[type=button],input[type=submit],.btn");
    if (!el || !isWrite(el)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    toast("⚠️ ما فيه نت — ما تقدر تضيف أو تعدل الحين", "bad");
    ping();
  }
  document.addEventListener("click", blockIfOffline, true);
  document.addEventListener("submit", function (e) {
    if (online) return;
    e.preventDefault(); e.stopImmediatePropagation();
    toast("⚠️ ما فيه نت — ما تقدر تحفظ الحين", "bad");
  }, true);

  /* ---------- داخل التطبيق: 🏠 و ➕ / ➖ ---------- */
  var ZKEY = "ghZoom:" + location.pathname.toLowerCase();
  var zoom = 1;
  // صفحة المربعات بدون تكبير وتصغير، فما نقرأ لها حجم محفوظ من قبل
  if (!isHome) try { zoom = parseFloat(localStorage.getItem(ZKEY)) || 1; } catch (e) {}
  function applyZoom() {
    zoom = Math.round(Math.min(1.6, Math.max(0.7, zoom)) * 10) / 10;
    document.documentElement.style.zoom = zoom === 1 ? "" : String(zoom);
    var bar = document.getElementById("ghBar");
    if (bar) bar.style.zoom = zoom === 1 ? "" : String(1 / zoom);
    try { localStorage.setItem(ZKEY, String(zoom)); } catch (e) {}
  }
  function buildBar() {
    if (!standalone || isHome || document.getElementById("ghBar")) return;
    addCss();
    var bar = document.createElement("div"); bar.id = "ghBar";
    var html = '<button type="button" data-a="home" aria-label="الرئيسية"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/></svg></button>';
    html += '<button type="button" data-a="in" aria-label="تكبير">＋</button><button type="button" data-a="out" aria-label="تصغير">－</button>';
    bar.innerHTML = html;
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var a = b.getAttribute("data-a");
      if (a === "home") location.href = HOME;
      else if (a === "in") { zoom += 0.1; applyZoom(); toast("حجم الصفحة " + Math.round(zoom * 100) + "%", "", 1200); }
      else if (a === "out") { zoom -= 0.1; applyZoom(); toast("حجم الصفحة " + Math.round(zoom * 100) + "%", "", 1200); }
    });
    document.body.appendChild(bar);
    applyZoom();
  }

  /* ---------- التحديث التلقائي ---------- */
  var PATH = location.pathname, UKEY = "ghUpd:" + PATH;
  var loaded = Date.parse(document.lastModified) || 0;   // تاريخ النسخة المفتوحة
  var newer = 0, checking = false, lastCheck = 0, lastAct = 0, lastType = 0, lastFile = 0, hidAt = 0, going = false;
  ["pointerdown", "keydown", "wheel", "touchmove"].forEach(function (n) { document.addEventListener(n, function () { lastAct = Date.now(); }, { capture: true, passive: true }); });
  document.addEventListener("input", function () { lastType = Date.now(); }, true);
  // اختيار ملف أو تصوير: الجوال يطلع من الصفحة ويرجع لها، فما نحدّث وقتها
  document.addEventListener("click", function (e) { var t = e.target; if (t && t.type === "file") lastFile = Date.now(); }, true);
  function windowOpen() {   // نافذة مفتوحة تغطي الصفحة
    var W = innerWidth, H = innerHeight, e = document.elementFromPoint(W / 2, H / 2);
    for (; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      if (getComputedStyle(e).position === "fixed") { var r = e.getBoundingClientRect(); if (r.width >= W * 0.9 && r.height >= H * 0.9) return true; }
    }
    return false;
  }
  function busy() {
    var a = document.activeElement, n = Date.now();
    return (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || n - lastType < 60000 || n - lastFile < 300000 || windowOpen();
  }
  function reloadNow() {
    if (going) return; going = true;
    try { sessionStorage.setItem(UKEY, String(newer)); } catch (e) {}
    var go = function () { location.reload(); };
    var t = setTimeout(go, 6000);
    // نجدد النسخة المحفوظة في الجهاز أول، بعدين نفتحها
    fetch(PATH, { cache: "reload" }).then(function (r) { return r.text(); }).then(function () { clearTimeout(t); go(); }, function () { clearTimeout(t); go(); });
    setTimeout(function () { going = false; }, 15000);
  }
  function showUpd() {
    if (!document.body || document.getElementById("ghUpd")) return;
    addCss();
    var b = document.createElement("button"); b.id = "ghUpd"; b.type = "button"; b.textContent = "🔄 فيه تحديث جديد — اضغط للتحديث";
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      if (windowOpen() && !confirm("عندك نافذة مفتوحة، واللي ما حفظته فيها بيروح. تحدّث الحين؟")) return;
      b.textContent = "جاري التحديث…"; reloadNow();
    });
    document.body.appendChild(b);
  }
  function decide(fresh) {   // fresh = توه فتح الصفحة أو رجع لها
    if (!newer || going || document.visibilityState !== "visible") return;
    var tried = ""; try { tried = sessionStorage.getItem(UKEY); } catch (e) {}
    if (tried === String(newer)) return;   // جربنا نفس التحديث وما وصل للجهاز بعد: لا نكرر
    if (!busy() && (fresh || Date.now() - lastAct > 180000)) reloadNow(); else showUpd();
  }
  function checkUpd(fresh) {
    if (checking || navigator.onLine === false) return;
    checking = true; lastCheck = Date.now();
    fetch(PATH, { method: "HEAD", cache: "no-store" }).then(function (r) {
      checking = false;
      var m = r.ok ? Date.parse(r.headers.get("last-modified") || "") : 0;
      if (!m) return;
      if (!loaded) { loaded = m; return; }
      if (m > loaded + 1500) { newer = m; decide(fresh); }
    }).catch(function () { checking = false; });
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState !== "visible") { hidAt = Date.now(); return; }
    checkUpd(Date.now() - hidAt > 20000);
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted) checkUpd(true); });
  setInterval(function () {
    if (document.visibilityState !== "visible") return;
    if (newer) decide(false);
    if (Date.now() - lastCheck > 120000) checkUpd(false);
  }, 30000);

  function init() { addCss(); paintBar(); buildBar(); ping(); checkUpd(true); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  if (standalone && zoom !== 1) document.documentElement.style.zoom = String(zoom);

  window.GHGuard = {
    isOnline: function () { return online; },
    onChange: function (f) { listeners.push(f); },
    check: ping,
    toast: toast,
    // للمواقع: قبل أي حفظ — يرجّع false ويطلع تنبيه لو ما فيه نت
    canWrite: function () {
      if (!online || navigator.onLine === false) { toast("⚠️ ما فيه نت — ما تقدر تضيف أو تعدل الحين", "bad"); ping(); return false; }
      return true;
    }
  };
})();
