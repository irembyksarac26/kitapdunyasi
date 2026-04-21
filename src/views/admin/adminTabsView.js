/**
 * @file adminTabsView.js
 * @description Admin paneli sekme yapısı.
 */
import { el } from '../../utils/dom.js';

export const renderAdminTabs = (activeTab, onTabChange) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'books', label: 'Kitaplar' },
    { id: 'authors', label: 'Yazarlar' },
    { id: 'publishers', label: 'Yayınevleri' },
    { id: 'customers', label: 'Müşteriler' },
    { id: 'orders', label: 'Siparişler' }
  ];

  return el('div', { className: 'admin-tabs' },
    ...tabs.map(tab => el('div', {
      className: `admin-tab ${activeTab === tab.id ? 'active' : ''}`,
      onClick: () => onTabChange(tab.id)
    }, tab.label))
  );
};
