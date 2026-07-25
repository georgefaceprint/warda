import './style.css';
import { WardaStaysApp } from './WardaStaysApp.js';

// Initialize the Warda Stays Antigravity application
document.addEventListener('DOMContentLoaded', () => {
  const appInstance = new WardaStaysApp();
  appInstance.mount('#app');

  // Register offline Service Worker engine for PWA caching & API fallback
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' })
        .then((registration) => {
          console.log('[Warda PWA] Service Worker registered successfully with scope:', registration.scope);
        })
        .catch((error) => {
          console.error('[Warda PWA] Service Worker registration failed:', error);
        });
    });
  }
});
