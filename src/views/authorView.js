/**
 * @file authorView.js
 * @description Yazar profilini ve eserlerini render eder.
 */
import { el } from '../utils/dom.js';
import { renderBookCard } from './components.js';

export const renderAuthor = (author, books, actions = {}) => {
  if (!author) return el('div', {}, 'Yazar bulunamadı.');

  return el('div', { className: 'author-page' },
    el('div', { className: 'author-header' },
      el('img', { src: author.img, className: 'author-img', referrerPolicy: 'no-referrer' }),
      el('div', { className: 'author-info' },
        el('h2', {}, author.name),
        author.award ? el('span', { className: 'badge' }, author.award) : null,
        el('p', { className: 'author-bio' }, author.bio)
      )
    ),
    el('h3', { className: 'section-title' }, `${author.name} Eserleri`),
    el('div', { className: 'book-grid' },
      ...books.map(book => renderBookCard(book, actions))
    )
  );
};
