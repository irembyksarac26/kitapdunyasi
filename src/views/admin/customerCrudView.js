/**
 * @file customerCrudView.js
 */
import { el } from '../../utils/dom.js';
import { renderPagination } from './bookCrudView.js';

export const renderCustomerTable = (customers, { onEdit, onDelete, onSearch, onAdd, pagination }) => {
  const { currentPage, totalPages, onPageChange } = pagination;

  return el('div', { className: 'admin-crud-content' },
    el('div', { className: 'admin-actions' },
      el('div', { className: 'admin-search-box' },
        el('input', { type: 'text', placeholder: 'Müşteri ara...', onInput: (e) => onSearch(e.target.value) })
      ),
      el('button', { className: 'btn btn-primary', onClick: onAdd }, '+ Yeni Müşteri Ekle')
    ),
    el('div', { className: 'admin-table-container' },
      el('table', { className: 'admin-table' },
        el('thead', {},
          el('tr', {},
            el('th', {}, 'ID'),
            el('th', {}, 'Ad Soyad'),
            el('th', {}, 'Telefon'),
            el('th', { style: { textAlign: 'right' } }, 'İşlemler')
          )
        ),
        el('tbody', {},
          ...customers.map(cust => el('tr', { id: `row-${cust.id}` },
            el('td', { style: { fontWeight: 'bold' } }, cust.id),
            el('td', {}, `${cust.name} ${cust.surname}`),
            el('td', {}, cust.phone || '-'),
            el('td', { style: { textAlign: 'right' } },
              el('button', { className: 'btn btn-sm btn-secondary', style: { marginRight: '5px' }, onClick: () => onEdit(cust) }, '✏️ Düzenle'),
              el('button', { className: 'btn btn-sm btn-danger', onClick: () => onDelete(cust.id) }, '🗑️ Sil')
            )
          ))
        )
      )
    ),
    renderPagination(currentPage, totalPages, onPageChange)
  );
};

export const renderCustomerForm = ({ addresses, customer = null, errors = {} }) => {
  return el('form', { className: 'crud-form', id: 'customer-form' },
    el('div', { className: 'form-row' },
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Ad*'),
        el('input', { type: 'text', name: 'name', className: 'form-input', value: customer?.name || '' }),
        errors.name ? el('div', { className: 'error-message' }, errors.name) : null
      ),
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Soyad*'),
        el('input', { type: 'text', name: 'surname', className: 'form-input', value: customer?.surname || '' }),
        errors.surname ? el('div', { className: 'error-message' }, errors.surname) : null
      )
    ),
    el('div', { className: 'form-row' },
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'E-mail*'),
        el('input', { type: 'email', name: 'email', className: 'form-input', value: customer?.email || '' }),
        errors.email ? el('div', { className: 'error-message' }, errors.email) : null
      ),
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Telefon (0532 000 0000)*'),
        el('input', { 
          type: 'text', 
          name: 'phone', 
          className: 'form-input', 
          value: customer?.phone || '',
          placeholder: '05xx xxx xxxx',
          oninput: (e) => {
             // Basic mask simulation
             let val = e.target.value.replace(/\D/g, '');
             if (val.length > 11) val = val.substring(0, 11);
             e.target.value = val; 
          }
        }),
        errors.phone ? el('div', { className: 'error-message' }, errors.phone) : null
      )
    ),
    el('div', { className: 'form-group' },
      el('label', { className: 'form-label' }, 'Adres Seçiniz*'),
      el('select', { name: 'addressId', className: 'form-select' },
         el('option', { value: '' }, 'Adres Seçiniz'),
         ...addresses.map(addr => el('option', { value: addr.id, selected: customer?.addressId === addr.id }, `${addr.title} - ${addr.id}`))
      ),
      errors.addressId ? el('div', { className: 'error-message' }, errors.addressId) : null
    )
  );
};
