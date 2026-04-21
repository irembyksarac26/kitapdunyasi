/**
 * @file orderCrudView.js
 * @description Sipariş durum güncelleme tablosu.
 */
import { el } from '../../utils/dom.js';
import { renderPagination } from './bookCrudView.js';
import { formatPrice } from '../../utils/format.js';

export const renderOrderTable = (orders, { onUpdateStatus, onSearch, pagination }) => {
  const { currentPage, totalPages, onPageChange } = pagination;

  const getStatusClass = (status) => {
    switch (status) {
      case 'H': return 'status-prep';
      case 'K': return 'status-shipping';
      case 'T': return 'status-delivered';
      default: return '';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'H': return 'Hazırlanıyor';
      case 'K': return 'Kargoda';
      case 'T': return 'Teslim Edildi';
      default: return status;
    }
  };

  return el('div', { className: 'admin-crud-content' },
    el('div', { className: 'admin-actions' },
      el('div', { className: 'admin-search-box' },
        el('input', { type: 'text', placeholder: 'Sipariş ID veya müşteri ara...', onInput: (e) => onSearch(e.target.value) })
      )
    ),
    el('div', { className: 'admin-table-container' },
      el('table', { className: 'admin-table' },
        el('thead', {},
          el('tr', {},
            el('th', {}, 'Sipariş ID'),
            el('th', {}, 'Müşteri'),
            el('th', {}, 'Tutar'),
            el('th', {}, 'Tarih'),
            el('th', {}, 'Durum'),
            el('th', { style: { textAlign: 'right' } }, 'Durum Güncelle')
          )
        ),
        el('tbody', {},
          ...orders.map(order => el('tr', { id: `row-${order.id}` },
            el('td', { style: { fontWeight: 'bold' } }, order.id),
            el('td', {}, order.customer ? `${order.customer.name} ${order.customer.surname}` : 'Bilinmiyor'),
            el('td', {}, formatPrice(order.total)),
            el('td', {}, order.date),
            el('td', {}, el('span', { className: `status-badge ${getStatusClass(order.status)}` }, getStatusLabel(order.status))),
            el('td', { style: { textAlign: 'right' } },
              el('div', { className: 'radio-group-container' },
                el('label', { className: 'radio-item' },
                  el('input', { type: 'radio', name: `status-${order.id}`, value: 'H', checked: order.status === 'H', onchange: () => onUpdateStatus(order.id, 'H') }),
                  'H'
                ),
                el('label', { className: 'radio-item' },
                  el('input', { type: 'radio', name: `status-${order.id}`, value: 'K', checked: order.status === 'K', onchange: () => onUpdateStatus(order.id, 'K') }),
                  'K'
                ),
                el('label', { className: 'radio-item' },
                  el('input', { type: 'radio', name: `status-${order.id}`, value: 'T', checked: order.status === 'T', onchange: () => onUpdateStatus(order.id, 'T') }),
                  'T'
                )
              )
            )
          ))
        )
      )
    ),
    renderPagination(currentPage, totalPages, onPageChange)
  );
};
