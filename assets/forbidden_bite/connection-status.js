(() => {
  'use strict';
  const banner=document.createElement('div');
  banner.className='restaurant-connection-status';
  banner.setAttribute('role','status');
  banner.style.cssText='padding:.55rem 1rem;background:#f3dfac;color:#453713;text-align:center;font:700 .875rem/1.4 system-ui,sans-serif;';
  banner.textContent='You are offline. Saved restaurant pages and dishes may still be available.';
  banner.hidden=navigator.onLine;
  document.body.prepend(banner);
  function update(){banner.hidden=navigator.onLine}
  window.addEventListener('online',update);window.addEventListener('offline',update);
})();
