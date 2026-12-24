// Кнопка «Установить» и регистрация работы без интернета
{
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/poker/sw.js', { scope: '/poker/' }).catch(() => {});
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const btns = () => document.querySelectorAll('[data-install]');
  const tip = () => document.getElementById('installTip');
  let ev = null;
  if (standalone) {
    document.documentElement.classList.add('installed');
  } else {
    addEventListener('beforeinstallprompt', e => {
      e.preventDefault(); ev = e;
      btns().forEach(b => b.hidden = false);
    });
    if (ios) btns().forEach(b => b.hidden = false);
    document.addEventListener('click', async e => {
      const b = e.target.closest('[data-install]'); if (!b) return;
      if (ev) {
        ev.prompt();
        const r = await ev.userChoice.catch(() => null);
        if (r && r.outcome === 'accepted') btns().forEach(x => x.hidden = true);
        ev = null;
      } else if (tip()) {
        tip().hidden = false; tip().scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        location.href = '/poker/#install';
      }
    });
    addEventListener('appinstalled', () => btns().forEach(x => x.hidden = true));
  }
}
