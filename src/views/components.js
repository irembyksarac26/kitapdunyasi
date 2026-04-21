/**
 * @file components.js
 * @description Tekrar kullanılabilir UI bileşenleri.
 * SRP: Sadece küçük UI parçalarının oluşturulmasından sorumlu.
 */
import { el } from '../utils/dom.js';
import { formatPrice } from '../utils/format.js';
import { isFav } from '../models/favModel.js';

/**
 * Kitap Kartı
 */
export const renderBookCard = (book, actions = {}) => {
  const { onCardClick, onAddToCart, onToggleFav } = actions;
  const isFavourite = isFav(book.id);

  return el('div', { className: 'book-card', 'data-category': book.category, onClick: () => onCardClick && onCardClick(book.id) },
    el('div', { className: 'card-badge' }, book.category),
    el('div', { className: 'card-fav-btn' + (isFavourite ? ' active' : ''), onClick: (e) => {
      e.stopPropagation();
      onToggleFav && onToggleFav(book.id);
    } }, isFavourite ? '❤️' : '🤍'),
    el('div', { className: 'card-img-container' },
      el('span', { className: 'card-emoji' }, book.emoji)
    ),
    el('div', { className: 'card-body' },
      el('h3', { className: 'card-title' }, book.title),
      el('p', { className: 'card-author' }, book.author?.name || 'Bilinmiyor'),
      el('div', { className: 'card-footer' },
        el('span', { className: 'card-price' }, formatPrice(book.price)),
        el('button', { 
          className: 'btn btn-primary btn-sm', 
          onClick: (e) => {
            e.stopPropagation();
            onAddToCart && onAddToCart(book);
          }
        }, 'Sepete Ekle')
      )
    )
  );
};

/**
 * Yıldız Puanlama
 */
export const renderStars = (rating) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(el('span', { className: 'star' + (i <= rating ? ' filled' : '') }, '★'));
  }
  return el('div', { className: 'stars' }, ...stars);
};

/**
 * Toast Bildirim
 */
export const showToast = (message, type = 'success') => {
  const toast = el('div', { className: `toast toast-${type}` }, message);
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }, 100);
};

/**
 * Özel Modal
 */
export const showModal = ({ title, content, onConfirm, confirmText = 'Tamam', cancelText = 'İptal' }) => {
  const overlay = el('div', { className: 'modal-overlay' });
  const modal = el('div', { className: 'modal-content' },
    el('h2', { className: 'modal-title' }, title),
    el('div', { className: 'modal-body' }, content),
    el('div', { className: 'modal-actions' },
      cancelText ? el('button', { className: 'btn btn-secondary', onClick: () => overlay.remove() }, cancelText) : null,
      el('button', { className: 'btn btn-primary', onClick: () => {
        onConfirm && onConfirm();
        overlay.remove();
      } }, confirmText)
    )
  );
  
  overlay.appendChild(modal);
  document.body.appendChild(overlay);
};
