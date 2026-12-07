/* رحلة مع ونس — تسجيل التطبيق وزرار «ثبّت التطبيق» */
(function(){
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (standalone) return;
  let seen = false; try { seen = localStorage.getItem('wonesInstallHide') === '1'; } catch (e) {}
  if (seen) return;
  const css = '.wi{position:fixed;inset-inline:12px;bottom:12px;z-index:9999;max-width:520px;margin:auto;background:#2F6FEB;color:#fff;border-radius:18px;padding:10px 12px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 24px #0004;font:600 15px/1.45 "Baloo Bhaijaan 2",system-ui,sans-serif;direction:rtl}.wi img{width:42px;height:42px;border-radius:50%;background:#fff;flex:none}.wi p{margin:0;flex:1}.wi button{font:inherit;border:0;border-radius:12px;min-height:40px;padding:0 12px;cursor:pointer}.wi .y{background:#FFC83D;color:#22305A;font-weight:800}.wi .n{background:transparent;color:#fff;font-size:22px;padding:0 6px}';
  function bar(html, onYes){
    if (document.querySelector('.wi')) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const d = document.createElement('div'); d.className = 'wi';
    d.innerHTML = '<img src="icons/icon-192.png" alt=""><p>' + html + '</p>' + (onYes ? '<button class="y">ثبّت</button>' : '') + '<button class="n" aria-label="إغلاق">×</button>';
    document.body.appendChild(d);
    d.querySelector('.n').onclick = () => { d.remove(); try { localStorage.setItem('wonesInstallHide', '1'); } catch (e) {} };
    if (onYes) d.querySelector('.y').onclick = () => { d.remove(); onYes(); };
  }
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    setTimeout(() => bar('ثبّت «رحلة مع ونس» كتطبيق على موبايلك', () => e.prompt()), 2500);
  });
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && /safari/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
  if (ios) setTimeout(() => bar('عشان تثبّت التطبيق: اضغط زرار المشاركة <b>⬆︎</b> وبعدين «إضافة إلى الشاشة الرئيسية»', null), 3000);
})();
