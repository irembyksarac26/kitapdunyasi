/**
 * @file homeView.js
 * @description Ana sayfa kitap listeleme gridini render eder.
 */
import { el } from '../utils/dom.js';
import { renderBookCard } from './components.js';
import { renderBanner } from './bannerView.js';

export const renderHome = (books, actions = {}) => {
  const { onSort, onFilter, currentSort, currentFilter } = actions;

  const categories = ['Tümü', 'Roman', 'Psikoloji', 'Tarih', 'Mizah', 'Polisiye', 'Klasik', 'Anı'];

  return el('div', { className: 'home-page' },
    renderBanner(),
    el('div', { className: 'controls-bar' },
      el('div', { className: 'filter-group' },
        el('label', {}, 'Kategori:'),
        el('select', { onChange: (e) => onFilter && onFilter(e.target.value), value: currentFilter },
          ...categories.map(cat => el('option', { value: cat }, cat))
        )
      ),
      el('div', { className: 'sort-group' },
        el('label', {}, 'Sıralama:'),
        el('select', { onChange: (e) => onSort && onSort(e.target.value), value: currentSort },
          el('option', { value: 'default' }, 'Önerilen'),
          el('option', { value: 'price-asc' }, 'Fiyat: Artan'),
          el('option', { value: 'price-desc' }, 'Fiyat: Azalan'),
          el('option', { value: 'name-asc' }, 'İsim: A-Z'),
          el('option', { value: 'date-desc' }, 'Yeni Gelenler')
        )
      )
    ),
    el('div', { className: 'book-grid' },
      ...books.map(book => renderBookCard(book, actions))
    ),
    books.length === 0 ? el('div', { className: 'empty-state' }, 'Aradığınız kriterlere uygun kitap bulunamadı.') : null
  );
};
