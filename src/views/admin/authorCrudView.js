/**
 * @file authorCrudView.js
 */
import { el } from '../../utils/dom.js';
import { renderPagination } from './bookCrudView.js';

export const renderAuthorTable = (authors, { onEdit, onDelete, onSearch, onAdd, pagination }) => {
  const { currentPage, totalPages, onPageChange } = pagination;

  return el('div', { className: 'admin-crud-content' },
    el('div', { className: 'admin-actions' },
      el('div', { className: 'admin-search-box' },
        el('input', { type: 'text', placeholder: 'Yazar ara...', onInput: (e) => onSearch(e.target.value) })
      ),
      el('button', { className: 'btn btn-primary', onClick: onAdd }, '+ Yeni Yazar Ekle')
    ),
    el('div', { className: 'admin-table-container' },
      el('table', { className: 'admin-table' },
        el('thead', {},
          el('tr', {},
            el('th', {}, 'ID'),
            el('th', {}, 'Ad Soyad'),
            el('th', {}, 'E-mail'),
            el('th', { style: { textAlign: 'right' } }, 'İşlemler')
          )
        ),
        el('tbody', {},
          ...authors.map(author => el('tr', { id: `row-${author.id}` },
            el('td', { style: { fontWeight: 'bold' } }, author.id),
            el('td', {}, `${author.name} ${author.surname}`),
            el('td', {}, author.email || '-'),
            el('td', { style: { textAlign: 'right' } },
              el('button', { className: 'btn btn-sm btn-secondary', style: { marginRight: '5px' }, onClick: () => onEdit(author) }, '✏️ Düzenle'),
              el('button', { className: 'btn btn-sm btn-danger', onClick: () => onDelete(author.id) }, '🗑️ Sil')
            )
          ))
        )
      )
    ),
    renderPagination(currentPage, totalPages, onPageChange)
  );
};

export const renderAuthorForm = ({ author = null, errors = {} }) => {
  return el('form', { className: 'crud-form', id: 'author-form' },
    el('div', { className: 'form-row' },
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Ad*'),
        el('input', { type: 'text', name: 'name', className: 'form-input', value: author?.name || '' }),
        errors.name ? el('div', { className: 'error-message' }, errors.name) : null
      ),
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Soyad*'),
        el('input', { type: 'text', name: 'surname', className: 'form-input', value: author?.surname || '' }),
        errors.surname ? el('div', { className: 'error-message' }, errors.surname) : null
      )
    ),
    el('div', { className: 'form-row' },
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'E-mail*'),
        el('input', { type: 'email', name: 'email', className: 'form-input', value: author?.email || '' }),
        errors.email ? el('div', { className: 'error-message' }, errors.email) : null
      ),
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Website'),
        el('input', { type: 'text', name: 'website', className: 'form-input', value: author?.website || '' })
      )
    ),
    el('div', { className: 'form-group' },
      el('label', { className: 'form-label' }, 'Biyografi (Min 50 Karakter)*'),
      el('textarea', { name: 'bio', className: 'form-textarea' }, author?.bio || ''),
      errors.bio ? el('div', { className: 'error-message' }, errors.bio) : null
    )
  );
};
