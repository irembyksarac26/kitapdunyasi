/**
 * @file adminView.js
 * @description Admin panelini render eder (İstatistikler, SAP tabloları).
 */
import { el } from '../utils/dom.js';
import { formatPrice } from '../utils/format.js';
import { getBooks } from '../models/bookModel.js';
import { getAuthors } from '../models/authorModel.js';
import { getOrders } from '../models/orderModel.js';
import { getReviews } from '../models/reviewModel.js';
import { getFavs } from '../models/favModel.js';
import { customers } from '../models/data.js';

export const renderAdmin = (actions = {}) => {
  const { onExportData, onLogout } = actions;
  
  const allBooks = getBooks();
  const allAuthors = getAuthors();
  const allOrders = getOrders();
  const allReviews = getReviews();
  const allFavs = getFavs();

  const totalRevenue = allOrders.reduce((acc, o) => 
    acc + o.items.reduce((sum, i) => sum + (i.price * i.qty), 0), 0);
  
  const avgBookPrice = (allBooks.reduce((acc, b) => acc + b.price, 0) / allBooks.length).toFixed(2);
  
  const categoryCount = allBooks.reduce((acc, b) => {
    acc[b.category] = (acc[b.category] || 0) + 1;
    return acc;
  }, {});

  const stats = [
    { label: 'Toplam Kitap', value: allBooks.length, icon: '📚' },
    { label: 'Aktif Yazar', value: allAuthors.length, icon: '✍️' },
    { label: 'Kayıtlı Müşteri', value: customers.length, icon: '👥' },
    { label: 'Toplam Sipariş', value: allOrders.length, icon: '📦' },
    { label: 'Toplam Ciro', value: formatPrice(totalRevenue), icon: '💰' },
    { label: 'Ort. Kitap Fiyatı', value: formatPrice(avgBookPrice), icon: '📊' },
    { label: 'Toplam Yorum', value: allReviews.length, icon: '💬' },
    { label: 'Favori Sayısı', value: allFavs.length, icon: '⭐' },
    { label: 'Stoktaki Ürün', value: allBooks.reduce((acc, b) => acc + b.stock, 0), icon: '📉' },
    { label: 'Teslim Edilen', value: allOrders.filter(o => o.status === 'T').length, icon: '✅' },
    { label: 'Yoldaki Sipariş', value: allOrders.filter(o => o.status === 'K').length, icon: '🚚' },
    { label: 'Hazırlanan', value: allOrders.filter(o => o.status === 'H').length, icon: '⏳' }
  ];

  return el('div', { className: 'admin-page' },
    el('div', { className: 'admin-header-row' },
      el('h2', {}, 'Admin Dashboard'),
      el('div', { className: 'admin-btns' },
        el('button', { className: 'btn btn-secondary', onClick: onExportData }, '📥 Verileri Dışa Aktar'),
        el('button', { className: 'btn btn-danger', onClick: onLogout }, 'Çıkış Yap')
      )
    ),

    el('div', { className: 'stats-grid' },
      ...stats.map(s => el('div', { className: 'stat-card' },
        el('div', { className: 'stat-icon' }, s.icon),
        el('div', { className: 'stat-info' },
          el('span', { className: 'stat-label' }, s.label),
          el('span', { className: 'stat-value' }, s.value)
        )
      ))
    ),

    el('div', { className: 'admin-secondary-grid' },
      el('div', { className: 'admin-section-card' },
        el('h3', {}, 'Kategori Dağılımı'),
        el('div', { className: 'category-bars' },
          ...Object.entries(categoryCount).map(([cat, count]) => {
            const percent = (count / allBooks.length) * 100;
            return el('div', { className: 'cat-bar-item' },
              el('span', {}, cat),
              el('div', { className: 'bar-bg' },
                el('div', { className: 'bar-fill', style: { width: `${percent}%` } })
              ),
              el('span', {}, count)
            );
          })
        )
      ),

      el('div', { className: 'admin-section-card' },
        el('h3', {}, 'SAP Tablo Eşleşmeleri'),
        el('table', { className: 'table table-sm' },
          el('thead', {},
            el('tr', {},
              el('th', {}, 'Tablo Adı'),
              el('th', {}, 'Tür'),
              el('th', {}, 'Kayıt')
            )
          ),
          el('tbody', {},
            el('tr', {}, el('td', {}, 'T001 (Books)'), el('td', {}, 'Master Data'), el('td', {}, allBooks.length)),
            el('tr', {}, el('td', {}, 'T002 (Authors)'), el('td', {}, 'Master Data'), el('td', {}, allAuthors.length)),
            el('tr', {}, el('td', {}, 'T003 (Publishers)'), el('td', {}, 'Master Data'), el('td', {}, allAuthors.length)),
            el('tr', {}, el('td', {}, 'KNA1 (Customers)'), el('td', {}, 'Master Data'), el('td', {}, customers.length)),
            el('tr', {}, el('td', {}, 'VBAK (Orders)'), el('td', {}, 'Transaction'), el('td', {}, allOrders.length)),
            el('tr', {}, el('td', {}, 'VBAP (OrderItems)'), el('td', {}, 'Transaction'), el('td', {}, allOrders.reduce((a,o) => a+o.items.length, 0))),
            el('tr', {}, el('td', {}, 'ADR6 (Addresses)'), el('td', {}, 'Relations'), el('td', {}, 8))
          )
        )
      )
    )
  );
};
