/**
 * @file headerView.js
 * @description Üst menü, arama çubuğu ve ikonik menüyü render eder.
 */
import { el } from '../utils/dom.js';
import { getCart } from '../models/cartModel.js';
import { getFavs } from '../models/favModel.js';

export const renderHeader = (actions = {}) => {
  const { onSearch, onNavigate, onToggleTheme, currentPage, searchQuery, onResetSearch, isAdmin } = actions;
  const cartCount = getCart().reduce((acc, item) => acc + item.qty, 0);
  const favCount = getFavs().length;

  return el('header', { className: 'main-header' },
    el('div', { className: 'header-top' },
      el('div', { className: 'logo', onClick: () => onNavigate('home') }, 
        el('div', { className: 'logo-badge' }, 'KD'),
        el('h1', {}, 'KitapDünyası')
      ),
      el('div', { className: 'search-container' },
        el('input', { 
          id: 'search-input',
          type: 'text', 
          placeholder: 'Kitap, yazar veya yayınevi ara...', 
          value: searchQuery || '',
          onKeyup: (e) => {
            if (e.key === 'Enter') onSearch && onSearch(e.target.value);
          }
        }),
        searchQuery ? el('button', { 
          className: 'search-reset-btn',
          title: 'Aramayı Temizle',
          onClick: onResetSearch
        }, '✕') : null,
        el('button', { 
          className: 'search-btn',
          onClick: () => {
            const val = document.getElementById('search-input').value;
            onSearch && onSearch(val);
          }
        }, 'ARA')
      ),
      el('nav', { className: 'header-icons' },
        el('button', { className: 'icon-btn', onClick: onToggleTheme }, 
          el('span', {}, '🌓'),
          el('span', { className: 'icon-label' }, 'Tema')
        ),
        el('button', { className: 'icon-btn', onClick: () => onNavigate('favs') }, 
          el('span', {}, '❤️'),
          favCount > 0 ? el('span', { className: 'badge' }, favCount) : null,
          el('span', { className: 'icon-label' }, 'Favoriler')
        ),
        el('button', { className: 'icon-btn', onClick: () => onNavigate('cart') }, 
          el('span', {}, '🛒'),
          cartCount > 0 ? el('span', { className: 'badge' }, cartCount) : null,
          el('span', { className: 'icon-label' }, 'Sepetim')
        )
      )
    ),
    el('nav', { className: 'header-bottom' },
      el('ul', {},
        el('li', { className: currentPage === 'home' || currentPage === 'book-detail' ? 'active' : '', onClick: () => onNavigate('home') }, 'KİTAPLAR'),
        el('li', { className: currentPage === 'authors' || currentPage === 'author-detail' ? 'active' : '', onClick: () => onNavigate('authors') }, 'YAZARLAR'),
        el('li', { className: currentPage === 'publishers' || currentPage === 'publisher-detail' ? 'active' : '', onClick: () => onNavigate('publishers') }, 'YAYINEVLERİ'),
        el('li', { className: currentPage === 'orders' ? 'active' : '', onClick: () => onNavigate('orders') }, 'SİPARİŞLER'),
        isAdmin ? el('li', { className: currentPage === 'customers' ? 'active' : '', onClick: () => onNavigate('customers') }, 'MÜŞTERİLER') : null,
        el('li', { className: currentPage === 'admin' ? 'active' : '', onClick: () => onNavigate('admin') }, 'ADMİN')
      )
    )
  );
};
