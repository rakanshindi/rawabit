/* زر "تثبيت التطبيق" + شرح الآيفون بالسهم — شركة غسان القابضة */
(function () {
  var ua = navigator.userAgent;
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  var inApp = /FBAN|FBAV|Instagram|Snapchat|Line\/|WhatsApp|TikTok|; wv\)/i.test(ua);
  var iosOtherBrowser = isIOS && /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  var deferred = null;

  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener("appinstalled", function () { close(); var b = document.getElementById("ghInstallBtn"); if (b) b.style.display = "none"; });

  var css = "#ghInst{position:fixed;inset:0;z-index:99999;background:rgba(30,22,8,.55);display:flex;align-items:flex-end;justify-content:center;font-family:Tajawal,-apple-system,system-ui,sans-serif;direction:rtl}" +
    "#ghInst .bx{background:#fffdf7;color:#3a2e17;width:100%;max-width:460px;border-radius:22px 22px 0 0;padding:22px 20px 26px;border-top:5px solid #b8892b;box-shadow:0 -10px 30px rgba(0,0,0,.2)}" +
    "#ghInst .hd{display:flex;align-items:center;gap:12px;margin-bottom:12px}#ghInst .hd img{width:54px;height:54px;border-radius:13px;border:1px solid #e5d6ac}" +
    "#ghInst h3{margin:0;font-size:20px}#ghInst p{margin:4px 0 0;color:#8a7a58;font-size:14px}" +
    "#ghInst ol{margin:10px 0 16px;padding:0 22px 0 0;font-size:16px;line-height:1.9}#ghInst b{color:#8a6414}" +
    "#ghInst .later{display:block;width:100%;padding:12px;border-radius:12px;border:1px solid #e5d6ac;background:#fbf5e6;color:#3a2e17;font:inherit;font-size:15px;cursor:pointer}" +
    "#ghInst .now{display:block;width:100%;padding:13px;margin-bottom:8px;border-radius:12px;border:0;background:#b8892b;color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer}" +
    "#ghInst .arrow{position:fixed;bottom:6px;left:50%;transform:translateX(-50%);font-size:46px;color:#e6c872;animation:ghB 1s infinite;text-shadow:0 2px 6px rgba(0,0,0,.4)}" +
    "#ghInst.ios .bx{margin-bottom:64px;border-radius:22px}" +
    "@keyframes ghB{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,10px)}}";

  function close() { var o = document.getElementById("ghInst"); if (o) o.remove(); }

  function guide() {
    close();
    var steps, cls = "";
    if (isIOS && (iosOtherBrowser || inApp)) {
      steps = "<li>انسخ الرابط وافتحه من متصفح <b>سفاري</b> (التثبيت ما يشتغل إلا منه)</li><li>بعدها اضغط زر التثبيت مرة ثانية</li>";
    } else if (isIOS) {
      cls = "ios";
      steps = "<li>اضغط زر <b>المشاركة</b> تحت <span style='font-size:20px'>⬆️</span><br><span style='font-size:13px;color:#8a7a58'>(في بعض الأجهزة: اضغط <b>⋯</b> أول ثم <b>مشاركة</b>)</span></li>" +
        "<li>انزل واختر <b>إضافة إلى الشاشة الرئيسية</b></li><li>اضغط <b>إضافة</b>، وافتح التطبيق من الأيقونة الجديدة</li>";
    } else if (isAndroid && inApp) {
      steps = "<li>اضغط النقاط فوق واختر <b>الفتح في كروم</b></li><li>بعدها اضغط زر التثبيت مرة ثانية</li>";
    } else {
      steps = "<li>اضغط <b>⋮</b> (الثلاث نقاط فوق)</li><li>اختر <b>تثبيت التطبيق</b> أو <b>إضافة إلى الشاشة الرئيسية</b></li><li>افتح التطبيق من الأيقونة الجديدة</li>";
    }
    var o = document.createElement("div");
    o.id = "ghInst"; o.className = cls;
    o.innerHTML = "<style>" + css + "</style><div class='bx'><div class='hd'><img src='/rawabit/icons/icon-192.png?v=2' alt=''><div><h3>ثبّت تطبيق غسان القابضة</h3><p>عشان يجيك التطبيق على الشاشة وتوصلك الإشعارات</p></div></div><ol>" +
      steps + "</ol>" + (deferred ? "<button class='now' type='button'>📲 تثبيت الآن</button>" : "") + "<button class='later' type='button'>لاحقاً</button></div>" + (cls === "ios" ? "<div class='arrow'>⬇</div>" : "");
    o.querySelector(".later").onclick = close;
    var nb = o.querySelector(".now"); if (nb) nb.onclick = function () { close(); install(); };
    o.addEventListener("click", function (e) { if (e.target === o) close(); });
    document.body.appendChild(o);
  }

  function install() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.finally(function () { deferred = null; });
      return;
    }
    guide();
  }

  window.GHInstall = { install: install, guide: guide, standalone: standalone, isIOS: isIOS, close: close };

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.getElementById("ghInstallBtn");
    if (!b) return;
    if (standalone) { b.style.display = "none"; return; }
    b.style.display = "";
    b.onclick = install;
    // على الجوال: يطلع الشرح تلقائياً مرة وحدة كل فتحة
    var mobile = isIOS || isAndroid;
    var seen = false; try { seen = sessionStorage.getItem("ghInstSeen") === "1"; sessionStorage.setItem("ghInstSeen", "1"); } catch (e) {}
    if (mobile && !seen) setTimeout(guide, 1200);
  });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/rawabit/sw.js", { scope: "/rawabit/" }).catch(function () {});
})();
