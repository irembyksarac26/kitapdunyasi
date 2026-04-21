/**
 * @file cartView.js
 * @description Sepet içeriğini ve toplam tutarı render eder.
 */
import { el } from '../utils/dom.js';
import { formatPrice } from '../utils/format.js';

export const renderCart = (cartItems, actions = {}) => {
  const { onUpdateQty, onRemove, onCheckout, onNavigate } = actions;
  const total = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  if (cartItems.length === 0) {
    return el('div', { className: 'cart-empty' },
      el('h2', {}, 'Sepetiniz Boş'),
      el('p', {}, 'Hemen alışverişe başlayın!'),
      el('button', { className: 'btn btn-primary', onClick: () => onNavigate('home') }, 'Kitaplara Göz At')
    );
  }

  return el('div', { className: 'cart-page' },
    el('h2', { className: 'page-title' }, 'Sepetim'),
    el('div', { className: 'cart-container' },
      el('div', { className: 'cart-items' },
        ...cartItems.map(item => el('div', { className: 'cart-item' },
          el('div', { className: 'cart-item-info' },
            el('span', { className: 'cart-item-emoji' }, item.emoji),
            el('div', {},
              el('h4', {}, item.title),
              el('p', { className: 'muted' }, item.author?.name)
            )
          ),
          el('div', { className: 'cart-item-actions' },
            el('div', { className: 'qty-controls' },
              el('button', { onClick: () => onUpdateQty(item.id, item.qty - 1) }, '-'),
              el('span', {}, item.qty),
              el('button', { onClick: () => onUpdateQty(item.id, item.qty + 1) }, '+')
            ),
            el('span', { className: 'cart-item-price' }, formatPrice(item.price * item.qty)),
            el('button', { className: 'remove-btn', onClick: () => onRemove(item.id) }, '🗑️')
          )
        ))
      ),
      el('div', { className: 'cart-summary' },
        el('h3', {}, 'Sipariş Özeti'),
        el('div', { className: 'summary-row' },
          el('span', {}, 'Ara Toplam'),
          el('span', {}, formatPrice(total))
        ),
        el('div', { className: 'summary-row' },
          el('span', {}, 'Kargo'),
          el('span', { className: 'free-shipping' }, 'Ücretsiz')
        ),
        el('hr', {}),
        el('div', { className: 'summary-row total' },
          el('span', {}, 'Toplam'),
          el('span', {}, formatPrice(total))
        ),
        el('button', { className: 'btn btn-primary btn-block', onClick: onCheckout }, 'Siparişi Tamamla')
      )
    )
  );
};
