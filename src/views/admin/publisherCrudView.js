/**
 * @file publisherCrudView.js
 */
import { el } from '../../utils/dom.js';
import { renderPagination } from './bookCrudView.js';

export const renderPublisherTable = (publishers, { onEdit, onDelete, onSearch, onAdd, pagination }) => {
  const { currentPage, totalPages, onPageChange } = pagination;

  return el('div', { className: 'admin-crud-content' },
    el('div', { className: 'admin-actions' },
      el('div', { className: 'admin-search-box' },
        el('input', { type: 'text', placeholder: 'Yayınevi ara...', onInput: (e) => onSearch(e.target.value) })
      ),
      el('button', { className: 'btn btn-primary', onClick: onAdd }, '+ Yeni Yayınevi Ekle')
    ),
    el('div', { className: 'admin-table-container' },
      el('table', { className: 'admin-table' },
        el('thead', {},
          el('tr', {},
            el('th', {}, 'ID'),
            el('th', {}, 'Yayınevi Adı'),
            el('th', {}, 'E-mail'),
            el('th', { style: { textAlign: 'right' } }, 'İşlemler')
          )
        ),
        el('tbody', {},
          ...publishers.map(pub => el('tr', { id: `row-${pub.id}` },
            el('td', { style: { fontWeight: 'bold' } }, pub.id),
            el('td', {}, pub.name),
            el('td', {}, pub.email || '-'),
            el('td', { style: { textAlign: 'right' } },
              el('button', { className: 'btn btn-sm btn-secondary', style: { marginRight: '5px' }, onClick: () => onEdit(pub) }, '✏️ Düzenle'),
              el('button', { className: 'btn btn-sm btn-danger', onClick: () => onDelete(pub.id) }, '🗑️ Sil')
            )
          ))
        )
      )
    ),
    renderPagination(currentPage, totalPages, onPageChange)
  );
};

export const renderPublisherForm = ({ publisher = null, errors = {} }) => {
  return el('form', { className: 'crud-form', id: 'publisher-form' },
    el('div', { className: 'form-group' },
      el('label', { className: 'form-label' }, 'Yayınevi İsmi*'),
      el('input', { type: 'text', name: 'name', className: 'form-input', value: publisher?.name || '' }),
      errors.name ? el('div', { className: 'error-message' }, errors.name) : null
    ),
    el('div', { className: 'form-row' },
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'E-mail*'),
        el('input', { type: 'email', name: 'email', className: 'form-input', value: publisher?.email || '' }),
        errors.email ? el('div', { className: 'error-message' }, errors.email) : null
      ),
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Website'),
        el('input', { type: 'text', name: 'website', className: 'form-input', value: publisher?.website || '' })
      )
    )
  );
};
