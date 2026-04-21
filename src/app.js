/**
 * @file app.js
 * @description Uygulama başlatıcı.
 * SRP: Sadece uygulamanın init işlemini yapara ve router'ı tetikler.
 */
import { initApp } from './controllers/router.js';

// DOM yüklendiğinde uygulamayı başlat
document.addEventListener('DOMContentLoaded', () => {
  console.log('KitapDünyası başlatılıyor...');
  initApp();
});
