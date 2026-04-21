/**
 * @file favView.js
 * @description Favori kitapları render eder.
 */
import { el } from '../utils/dom.js';
import { renderBookCard } from './components.js';

export const renderFavs = (favBooks, actions = {}) => {
  if (favBooks.length === 0) {
    return el('div', { className: 'empty-page' },
      el('h2', {}, 'Favorileriniz Boş'),
      el('p', {}, 'Henüz hiçbir kitabı favorilerinize eklemediniz.')
    );
  }

  return el('div', { className: 'favs-page' },
    el('h2', { className: 'page-title' }, 'Favorilerim'),
    el('div', { className: 'book-grid' },
      ...favBooks.map(book => renderBookCard(book, actions))
    )
  );
};
