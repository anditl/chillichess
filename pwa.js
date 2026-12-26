let installEvent = null;
const installButton = document.getElementById('install-app');
const installed = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);

if (installButton && !installed && ios) {
  installButton.hidden = false;
  installButton.textContent = 'Install app';
  installButton.addEventListener('click', () => {
    const status = document.getElementById('status');
    if (status) status.textContent = 'In Safari: tap Share, then choose “Add to Home Screen”.';
  });
}

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installEvent = event;
  if (installButton) {
    installButton.hidden = false;
    installButton.textContent = 'Install app';
  }
});

installButton?.addEventListener('click', async () => {
  if (!installEvent) return;
  installEvent.prompt();
  await installEvent.userChoice;
  installEvent = null;
  installButton.hidden = true;
});

window.addEventListener('appinstalled', () => {
  installEvent = null;
  if (installButton) installButton.hidden = true;
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}