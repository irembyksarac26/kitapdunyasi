/**
 * @file customersView.js
 * @description Müşteri listesini ve derin adres zincirini render eder.
 * SAP: Address -> Street -> City -> State -> Country bağlantısını gösterir.
 */
import { el } from '../utils/dom.js';

export const renderCustomers = (customers) => {
  return el('div', { className: 'customers-page' },
    el('h2', { className: 'page-title' }, 'Müşteri Kayıtları'),
    el('div', { className: 'customers-grid' },
      ...customers.map(cust => {
        const addr = cust.address;
        const addressChain = addr ? `${addr.street?.name}, No:${addr.doorNo}, Kat:${addr.floor}, ${addr.city?.name} / ${addr.state?.name}, ${addr.country?.name}` : 'Adres bilgisi bulunamadı';

        return el('div', { className: 'customer-card' },
          el('div', { className: 'cust-avatar' }, cust.name.charAt(0)),
          el('div', { className: 'cust-info' },
            el('h4', {}, cust.name),
            el('p', { className: 'cust-phone' }, '📞 ', cust.phone),
            el('div', { className: 'address-trace' },
              el('span', { className: 'trace-label' }, 'SAP Adres Zinciri:'),
              el('div', { className: 'trace-path' },
                el('span', {}, addr.country?.name),
                el('span', { className: 'arrow' }, '→'),
                el('span', {}, addr.state?.name),
                el('span', { className: 'arrow' }, '→'),
                el('span', {}, addr.city?.name),
                el('span', { className: 'arrow' }, '→'),
                el('span', {}, addr.street?.name)
              ),
              el('p', { className: 'full-address' }, addressChain)
            )
          )
        );
      })
    )
  );
};
