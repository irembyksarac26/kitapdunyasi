/**
 * @file publisherView.js
 * @description Yayın evi profilini ve kitaplarını render eder.
 */
import { el } from '../utils/dom.js';
import { renderBookCard } from './components.js';

export const renderPublisher = (publisher, books, actions = {}) => {
  if (!publisher) return el('div', {}, 'Yayın evi bulunamadı.');

  return el('div', { className: 'publisher-page' },
    el('div', { className: 'publisher-header' },
      el('h2', {}, publisher.name),
      el('p', { className: 'muted' }, `Merkez: ${publisher.city}`)
    ),
    el('h3', { className: 'section-title' }, 'Yayınlanan Kitaplar'),
    el('div', { className: 'book-grid' },
      ...books.map(book => renderBookCard(book, actions))
    )
  );
};
