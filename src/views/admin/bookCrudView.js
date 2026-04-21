/**
 * @file bookCrudView.js
 * @description Kitap yönetimi tablosu ve formu.
 */
import { el } from '../../utils/dom.js';
import { formatPrice } from '../../utils/format.js';

export const renderBookTable = (books, { onEdit, onDelete, onSearch, onAdd, pagination }) => {
  const { currentPage, totalPages, onPageChange } = pagination;

  return el('div', { className: 'admin-crud-content' },
    el('div', { className: 'admin-actions' },
      el('div', { className: 'admin-search-box' },
        el('input', { 
          type: 'text', 
          placeholder: 'Kitap veya yazar ara...',
          onInput: (e) => onSearch(e.target.value)
        })
      ),
      el('button', { className: 'btn btn-primary', onClick: onAdd }, '+ Yeni Kitap Ekle')
    ),
    el('div', { className: 'admin-table-container' },
      el('table', { className: 'admin-table' },
        el('thead', {},
          el('tr', {},
            el('th', {}, 'ID'),
            el('th', {}, 'Kitap Adı'),
            el('th', {}, 'Yazar'),
            el('th', {}, 'Fiyat'),
            el('th', {}, 'Stok'),
            el('th', { style: { textAlign: 'right' } }, 'İşlemler')
          )
        ),
        el('tbody', {},
          ...books.map(book => el('tr', { id: `row-${book.id}` },
            el('td', { style: { fontWeight: 'bold' } }, book.id),
            el('td', {}, book.title),
            el('td', {}, book.author ? `${book.author.name} ${book.author.surname}` : 'Bilinmiyor'),
            el('td', {}, formatPrice(book.price)),
            el('td', {}, book.stock ? '✅ Var' : '❌ Yok'),
            el('td', { style: { textAlign: 'right' } },
              el('button', { className: 'btn btn-sm btn-secondary', style: { marginRight: '5px' }, onClick: () => onEdit(book) }, '✏️ Düzenle'),
              el('button', { className: 'btn btn-sm btn-danger', onClick: () => onDelete(book.id) }, '🗑️ Sil')
            )
          ))
        )
      )
    ),
    renderPagination(currentPage, totalPages, onPageChange)
  );
};

export const renderPagination = (current, total, onChange) => {
  return el('div', { className: 'pagination' },
    el('button', { 
      className: 'pagination-btn', 
      disabled: current === 1,
      onClick: () => onChange(current - 1)
    }, '◄ Önceki'),
    el('span', {}, `Sayfa ${current} / ${total}`),
    el('button', { 
      className: 'pagination-btn', 
      disabled: current === total,
      onClick: () => onChange(current + 1)
    }, 'Sonraki ►')
  );
};

export const renderBookForm = ({ authors, publishers, book = null, errors = {} }) => {
  const categories = ['Roman', 'Psikoloji', 'Tarih', 'Mizah', 'Polisiye', 'Klasik', 'Anı'];
  
  return el('form', { className: 'crud-form', id: 'book-form', onsubmit: (e) => e.preventDefault() },
    el('div', { className: 'form-group' },
      el('label', { className: 'form-label' }, 'Kitap Başlığı*'),
      el('input', { 
        type: 'text', 
        name: 'title', 
        className: 'form-input' + (errors.title ? ' error' : ''), 
        value: book?.title || '',
        placeholder: 'Kitap adını giriniz...'
      }),
      errors.title ? el('div', { className: 'error-message' }, errors.title) : null
    ),
    el('div', { className: 'form-row' },
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Yazar*'),
        el('select', { name: 'authorId', className: 'form-select' },
          el('option', { value: '' }, 'Yazar Seçiniz'),
          ...authors.map(a => el('option', { value: a.id, selected: book?.authorId === a.id }, `${a.name} ${a.surname}`))
        ),
        errors.authorId ? el('div', { className: 'error-message' }, errors.authorId) : null
      ),
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Yayınevi*'),
        el('select', { name: 'publisherId', className: 'form-select' },
          el('option', { value: '' }, 'Yayınevi Seçiniz'),
          ...publishers.map(p => el('option', { value: p.id, selected: book?.publisherId === p.id }, p.name))
        ),
        errors.publisherId ? el('div', { className: 'error-message' }, errors.publisherId) : null
      )
    ),
    el('div', { className: 'form-row' },
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Kategori*'),
        el('select', { name: 'category', className: 'form-select' },
          ...categories.map(cat => el('option', { value: cat, selected: book?.category === cat }, cat))
        )
      ),
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Fiyat (TL)*'),
        el('input', { type: 'number', name: 'price', className: 'form-input', value: book?.price || '', step: '0.01' }),
        errors.price ? el('div', { className: 'error-message' }, errors.price) : null
      )
    ),
    el('div', { className: 'form-row' },
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Sayfa Sayısı*'),
        el('input', { type: 'number', name: 'pages', className: 'form-input', value: book?.pages || '' }),
        errors.pages ? el('div', { className: 'error-message' }, errors.pages) : null
      ),
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Yayın Tarihi (YYYYMMDD)*'),
        el('input', { type: 'text', name: 'date', className: 'form-input', value: book?.date || '', placeholder: '20230515' }),
        errors.date ? el('div', { className: 'error-message' }, errors.date) : null
      )
    ),
    el('div', { className: 'form-row' },
      el('div', { className: 'form-group' },
        el('label', { className: 'form-label' }, 'Emoji (Varsayılan 📖)'),
        el('input', { type: 'text', name: 'emoji', className: 'form-input', value: book?.emoji || '📖', maxlength: '2' })
      ),
      el('div', { className: 'form-group', style: { display: 'flex', alignItems: 'flex-end', paddingBottom: '12px' } },
        el('label', { className: 'checkbox-group' },
          el('input', { type: 'checkbox', name: 'stock', checked: book ? book.stock : true }),
          el('span', {}, 'Stokta Var')
        )
      )
    ),
    el('div', { className: 'form-group' },
      el('label', { className: 'form-label' }, 'Kitap Açıklaması*'),
      el('textarea', { name: 'desc', className: 'form-textarea' }, book?.desc || ''),
      errors.desc ? el('div', { className: 'error-message' }, errors.desc) : null
    )
  );
};
