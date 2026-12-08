(() => {
  'use strict';
  const button = document.getElementById('pwaInstall');
  if (!button) return;
  const standalone = window.matchMedia('(display-mode: standalone)');
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let deferredPrompt = null;
  const storageKey = 'catira.pwa.native-installed.v1';
  let installed = false;
  try { installed = window.localStorage.getItem(storageKey) === '1'; } catch {}
  function markInstalled(value) {
    installed = value;
    try {
      if (value) window.localStorage.setItem(storageKey, '1');
      else window.localStorage.removeItem(storageKey);
    } catch {}
  }
  let requesting = false;
  const isInstalled = () => installed || standalone.matches || navigator.standalone === true;
  const refresh = () => {
    button.hidden = isInstalled();
  };
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    if (standalone.matches || navigator.standalone === true) return;
    // A fresh native offer means the app is installable again (e.g. after uninstall).
    markInstalled(false);
    deferredPrompt = event;
    refresh();
  });
  window.addEventListener('appinstalled', () => {
    markInstalled(true);
    deferredPrompt = null;
    refresh();
  });
  if (standalone.addEventListener) standalone.addEventListener('change', refresh);
  else if (standalone.addListener) standalone.addListener(refresh);
  window.addEventListener('pageshow', refresh);
  button.addEventListener('click', async () => {
    if (isInstalled() || requesting) return;
    if (!deferredPrompt) {
      if (isIOS) {
        window.alert('Para instalar o Catira.com no iPhone ou iPad: abra no Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”.');
      } else if (/Android/i.test(navigator.userAgent)) {
        window.alert('Para instalar o Catira.com: abra esta página no Chrome, toque no menu ⋮ e escolha “Instalar app” ou “Adicionar à tela inicial”. Se estiver no navegador de outro aplicativo, abra no Chrome primeiro.');
      } else {
        window.alert('Para instalar no computador, procure “Instalar Catira.com” no menu do Chrome ou Edge. No celular, abra este mesmo endereço e toque em Instalar app.');
      }
      return;
    }
    const prompt = deferredPrompt;
    deferredPrompt = null;
    requesting = true;
    refresh();
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice && choice.outcome === 'accepted') markInstalled(true);
    } catch {
      // The browser may revoke an installation prompt. Wait for a fresh event.
    } finally {
      requesting = false;
      refresh();
    }
  });
  refresh();
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('/pwa-sw.js').catch(() => {
      // Installation is optional; marketplace remains available.
    });
  }
})();
