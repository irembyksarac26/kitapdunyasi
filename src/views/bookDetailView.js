/**
 * @file bookDetailView.js
 * @description Kitap detay sayfasını render eder.
 */
import { el } from '../utils/dom.js';
import { formatPrice, formatDate } from '../utils/format.js';
import { renderStars } from './components.js';
import { getReviewsByBook, getAvgRating } from '../models/reviewModel.js';
import { getOrderItemsByBook } from '../models/orderModel.js';

export const renderBookDetail = (book, actions = {}) => {
  if (!book) return el('div', {}, 'Kitap bulunamadı.');

  const { onAddToCart, onAddReview } = actions;
  const reviews = getReviewsByBook(book.id);
  const avgRating = getAvgRating(book.id);
  const buyers = getOrderItemsByBook(book.id);

  return el('div', { className: 'book-detail' },
    el('div', { className: 'detail-main' },
      el('div', { className: 'detail-left' },
        el('div', { className: 'detail-cover' },
          el('span', { className: 'detail-emoji' }, book.emoji)
        )
      ),
      el('div', { className: 'detail-right' },
        el('h2', { className: 'detail-title' }, book.title),
        el('p', { className: 'detail-author' }, 'Yazar: ', el('span', {}, book.author?.name)),
        el('div', { className: 'detail-rating' },
          renderStars(Math.round(avgRating)),
          el('span', {}, ` (${avgRating}/5)`)
        ),
        el('p', { className: 'detail-desc' }, book.desc),
        el('div', { className: 'detail-info-grid' },
          el('div', {}, el('strong', {}, 'Yayıncı: '), book.publisher?.name),
          el('div', {}, el('strong', {}, 'Kategori: '), book.category),
          el('div', {}, el('strong', {}, 'Sayfa: '), book.pages),
          el('div', {}, el('strong', {}, 'Tarih: '), formatDate(book.date)),
          el('div', {}, el('strong', {}, 'Stok: '), book.stock > 0 ? `${book.stock} Adet` : el('span', {style: 'color:red'}, 'Tükendi'))
        ),
        el('div', { className: 'detail-price-action' },
          el('span', { className: 'detail-price' }, formatPrice(book.price)),
          el('button', { 
            className: 'btn btn-primary btn-lg', 
            disabled: book.stock === 0,
            onClick: () => onAddToCart && onAddToCart(book)
          }, 'Sepete Ekle')
        )
      )
    ),
    
    el('section', { className: 'detail-section' },
      el('h3', {}, 'Satın Alanlar (Sipariş Geçmişi)'),
      el('table', { className: 'table' },
        el('thead', {},
          el('tr', {},
            el('th', {}, 'Müşteri'),
            el('th', {}, 'Sipariş No'),
            el('th', {}, 'Tarih'),
            el('th', {}, 'Durum')
          )
        ),
        el('tbody', {},
          ...buyers.map(item => el('tr', {},
            el('td', {}, item.customer?.name || 'Bilinmiyor'),
            el('td', {}, item.orderId),
            el('td', {}, formatDate(item.order?.date)),
            el('td', {}, item.order?.status === 'T' ? 'Teslim Edildi' : 'Yolda')
          ))
        )
      ),
      buyers.length === 0 ? el('p', {className: 'muted'}, 'Bu kitabı henüz kimse satın almadı.') : null
    ),

    el('section', { className: 'detail-section' },
      el('h3', {}, 'Yorumlar'),
      el('div', { className: 'review-form' },
        el('h4', {}, 'Yorum Yaz'),
        el('div', { className: 'review-stars-input' },
          ...[1,2,3,4,5].map(i => el('span', { 
            className: 'star-input', 
            onClick: (e) => {
              document.querySelectorAll('.star-input').forEach(s => s.classList.remove('active'));
              e.target.classList.add('active');
              e.target.dataset.value = i;
            }
          }, '★'))
        ),
        el('textarea', { id: 'rev-text', placeholder: 'Düşüncelerinizi paylaşın...' }),
        el('button', { className: 'btn btn-primary', onClick: () => {
          const text = document.getElementById('rev-text').value;
          const starActive = document.querySelector('.star-input.active');
          const rating = starActive ? parseInt(starActive.dataset.value) : 0;
          if (text && rating) {
            onAddReview && onAddReview({ bookId: book.id, text, rating, user: 'Ziyaretçi' });
            document.getElementById('rev-text').value = '';
          }
        }}, 'Gönder')
      ),
      el('div', { className: 'review-list' },
        ...reviews.map(rev => el('div', { className: 'review-item' },
          el('div', { className: 'review-header' },
            el('strong', {}, rev.user),
            renderStars(rev.rating)
          ),
          el('p', {}, rev.text),
          el('span', { className: 'review-date' }, new Date(rev.date).toLocaleDateString('tr-TR'))
        ))
      ),
      reviews.length === 0 ? el('p', {className: 'muted'}, 'Henüz yorum yapılmamış.') : null
    )
  );
};
