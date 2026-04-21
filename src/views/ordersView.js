/**
 * @file ordersView.js
 * @description Sipariş geçmişini render eder.
 */
import { el } from '../utils/dom.js';
import { formatPrice, formatDate } from '../utils/format.js';

export const renderOrders = (orders) => {
  const getStatusText = (status) => {
    switch(status) {
      case 'H': return { text: 'Hazırlanıyor', class: 'status-preparing' };
      case 'K': return { text: 'Kargoda', class: 'status-shipping' };
      case 'T': return { text: 'Teslim Edildi', class: 'status-delivered' };
      default: return { text: 'Bilinmiyor', class: '' };
    }
  };

  return el('div', { className: 'orders-page' },
    el('h2', { className: 'page-title' }, 'Sipariş Geçmişi'),
    el('div', { className: 'orders-list' },
      ...orders.map(order => {
        const status = getStatusText(order.status);
        const orderTotal = order.items.reduce((acc, item) => acc + (item.price * item.qty), 0);

        return el('div', { className: 'order-card' },
          el('div', { className: 'order-header' },
            el('div', {},
              el('span', { className: 'muted' }, 'Sipariş Tarihi: '),
              el('strong', {}, formatDate(order.date))
            ),
            el('div', {},
              el('span', { className: 'muted' }, 'Müşteri: '),
              el('strong', {}, order.customer?.name)
            ),
            el('div', { className: `order-status ${status.class}` }, status.text)
          ),
          el('div', { className: 'order-items-minimal' },
            ...order.items.map(item => el('div', { className: 'order-item-mini' },
              el('span', { className: 'mini-emoji' }, item.book?.emoji),
              el('span', {}, item.book?.title, ` x ${item.qty}`)
            ))
          ),
          el('div', { className: 'order-footer' },
            el('span', {}, 'Toplam: ', el('strong', {}, formatPrice(orderTotal)))
          )
        );
      })
    )
  );
};
