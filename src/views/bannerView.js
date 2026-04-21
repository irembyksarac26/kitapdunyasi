/**
 * @file bannerView.js
 * @description Ana sayfadaki estetik hero banner'ı render eder.
 */
import { el } from '../utils/dom.js';

export const renderBanner = () => {
  return el('section', { className: 'hero-banner' },
    el('div', { className: 'hero-content' },
      el('h2', { className: 'hero-title' }, 'Kitap Dünyasına Hoş Geldiniz'),
      el('p', { className: 'hero-subtitle' }, 'Binlerce kitap arasından en sevdiklerini bul, sepetine ekle ve okumaya başla.'),
      el('div', { className: 'hero-stats' },
        el('div', { className: 'stat-item' },
          el('span', { className: 'stat-number' }, '50.000+'),
          el('span', { className: 'stat-text' }, 'Kitap Çeşidi')
        ),
        el('div', { className: 'stat-item' },
          el('span', { className: 'stat-number' }, '10.000+'),
          el('span', { className: 'stat-text' }, 'Mutlu Okur')
        ),
        el('div', { className: 'stat-item' },
          el('span', { className: 'stat-number' }, '150+'),
          el('span', { className: 'stat-text' }, 'Yayınevi')
        )
      )
    ),
    el('div', { className: 'hero-image' },
      el('span', { className: 'hero-emoji' }, '📚✨')
    )
  );
};
