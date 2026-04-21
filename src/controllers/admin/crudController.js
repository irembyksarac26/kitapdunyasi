/**
 * @file crudController.js
 * @description Admin CRUD sayfalarının koordinasyonu.
 */
import { el } from '../../utils/dom.js';
import { showToast } from '../../views/components.js';
import { renderAdminTabs } from '../../views/admin/adminTabsView.js';
import { renderFormModal } from '../../views/admin/formModalView.js';
import { renderConfirmModal } from '../../views/admin/confirmModalView.js';

// Models
import * as BookModel from '../../models/bookModel.js';
import * as AuthorModel from '../../models/authorModel.js';
import * as PublisherModel from '../../models/publisherModel.js';
import * as CustomerModel from '../../models/customerModel.js';
import * as OrderModel from '../../models/orderModel.js';
import { addresses } from '../../models/data.js';

// CRUD Views
import { renderBookTable, renderBookForm } from '../../views/admin/bookCrudView.js';
import { renderAuthorTable, renderAuthorForm } from '../../views/admin/authorCrudView.js';
import { renderPublisherTable, renderPublisherForm } from '../../views/admin/publisherCrudView.js';
import { renderCustomerTable, renderCustomerForm } from '../../views/admin/customerCrudView.js';
import { renderOrderTable } from '../../views/admin/orderCrudView.js';

import { validateEmail, isEmpty, minLength, isPositive, validatePhone } from '../../utils/validator.js';

const crudState = {
  activeTab: 'books',
  searchQuery: '',
  currentPage: 1,
  pageSize: 10,
  editingItem: null,
  errors: {}
};

export const renderAdminCrud = (container, onLogout, onExportData, onResetData) => {
  const refresh = () => renderAdminCrud(container, onLogout, onExportData, onResetData);

  container.innerHTML = '';
  
  const mainWrapper = el('div', { className: 'admin-crud-container' });
  container.appendChild(mainWrapper);

  // Top header with logout/export
  const topBar = el('div', { className: 'admin-top-bar', style: { display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' } },
    el('h1', { style: { margin: 0, fontSize: '1.5rem' } }, 'KitapDünyası Yönetim Paneli'),
    el('div', { style: { display: 'flex', gap: '10px' } },
      el('button', { className: 'btn btn-secondary', onClick: onResetData }, '🔄 Verileri Sıfırla'),
      el('button', { className: 'btn btn-secondary', onClick: onExportData }, '📥 Veriyi İndir (JSON)'),
      el('button', { className: 'btn btn-danger', onClick: onLogout }, 'Çıkış Yap')
    )
  );
  mainWrapper.appendChild(topBar);

  // Tabs
  const tabs = renderAdminTabs(crudState.activeTab, (tabId) => {
    crudState.activeTab = tabId;
    crudState.searchQuery = '';
    crudState.currentPage = 1;
    refresh();
  });
  mainWrapper.appendChild(tabs);

  const contentArea = el('div', { className: 'tab-content-area' });
  mainWrapper.appendChild(contentArea);

  // Load correct tab content
  switch (crudState.activeTab) {
    case 'dashboard':
      renderDashboard(contentArea);
      break;
    case 'books':
      handleBookTab(contentArea, refresh);
      break;
    case 'authors':
      handleAuthorTab(contentArea, refresh);
      break;
    case 'publishers':
      handlePublisherTab(contentArea, refresh);
      break;
    case 'customers':
      handleCustomerTab(contentArea, refresh);
      break;
    case 'orders':
      handleOrderTab(contentArea, refresh);
      break;
  }
};

const renderDashboard = (container) => {
  const books = BookModel.getBooks();
  const orders = OrderModel.getOrders();
  const customers = CustomerModel.getCustomers();
  
  container.appendChild(el('div', { className: 'admin-dashboard' },
    el('h3', {}, 'Genel Durum'),
    el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' } },
      el('div', { className: 'stat-card', style: { padding: '1rem', background: 'var(--bg-cream)', borderRadius: '8px' } },
        el('div', { style: { opacity: 0.6, fontSize: '0.8rem' } }, 'Toplam Kitap'),
        el('div', { style: { fontSize: '1.5rem', fontWeight: 'bold' } }, books.length)
      ),
      el('div', { className: 'stat-card', style: { padding: '1rem', background: 'var(--bg-cream)', borderRadius: '8px' } },
        el('div', { style: { opacity: 0.6, fontSize: '0.8rem' } }, 'Toplam Sipariş'),
        el('div', { style: { fontSize: '1.5rem', fontWeight: 'bold' } }, orders.length)
      ),
      el('div', { className: 'stat-card', style: { padding: '1rem', background: 'var(--bg-cream)', borderRadius: '8px' } },
        el('div', { style: { opacity: 0.6, fontSize: '0.8rem' } }, 'Kayıtlı Müşteri'),
        el('div', { style: { fontSize: '1.5rem', fontWeight: 'bold' } }, customers.length)
      )
    )
  ));
};

// -- BOOK TAB HANDLERS --
const handleBookTab = (container, refresh) => {
  let list = BookModel.getBooks();
  if (crudState.searchQuery.length >= 2) {
    list = list.filter(b => b.title.toLowerCase().includes(crudState.searchQuery.toLowerCase()));
  }

  const totalPages = Math.ceil(list.length / crudState.pageSize) || 1;
  const pagedList = list.slice((crudState.currentPage - 1) * crudState.pageSize, crudState.currentPage * crudState.pageSize);

  const table = renderBookTable(pagedList, {
    onSearch: (q) => { crudState.searchQuery = q; crudState.currentPage = 1; refresh(); },
    onEdit: (book) => openBookForm(book, refresh),
    onDelete: (id) => openConfirmModal('Kitabı Sil', 'Bu kitabı silmek istediğinizden emin misiniz?', () => {
      BookModel.deleteBook(id);
      showToast('Kitap başarıyla silindi.');
      refresh();
    }),
    onAdd: () => openBookForm(null, refresh),
    pagination: {
      currentPage: crudState.currentPage,
      totalPages: totalPages,
      onPageChange: (p) => { crudState.currentPage = p; refresh(); }
    }
  });
  container.appendChild(table);
};

const openBookForm = (book, refresh) => {
  const isEdit = !!book;
  crudState.errors = {};
  
  const validate = (data) => {
    const errs = {};
    if (isEmpty(data.title) || !minLength(data.title, 3)) errs.title = 'Başlık en az 3 karakter olmalıdır.';
    if (isEmpty(data.authorId)) errs.authorId = 'Yazar seçilmelidir.';
    if (isEmpty(data.publisherId)) errs.publisherId = 'Yayınevi seçilmelidir.';
    if (!isPositive(data.price)) errs.price = 'Geçerli bir fiyat giriniz.';
    if (!isPositive(data.pages)) errs.pages = 'Geçerli bir sayfa sayısı giriniz.';
    if (isEmpty(data.date) || data.date.length !== 8) errs.date = 'Tarih YYYYMMDD formatında olmalıdır.';
    if (isEmpty(data.desc) || !minLength(data.desc, 20)) errs.desc = 'Açıklama en az 20 karakter olmalıdır.';
    return errs;
  };

  const showModal = () => {
    const form = renderBookForm({
      authors: AuthorModel.getAuthors(),
      publishers: PublisherModel.getPublishers(),
      book,
      errors: crudState.errors
    });

    const modal = renderFormModal({
      title: isEdit ? 'Kitabı Düzenle' : 'Yeni Kitap Ekle',
      formContent: form,
      onSave: () => {
        const formData = new FormData(document.getElementById('book-form'));
        const data = {
          title: formData.get('title'),
          authorId: formData.get('authorId'),
          publisherId: formData.get('publisherId'),
          category: formData.get('category'),
          price: parseFloat(formData.get('price') || '0'),
          pages: parseInt(formData.get('pages') || '0'),
          date: formData.get('date'),
          stock: formData.get('stock') === 'on' || formData.get('stock') === 'true',
          emoji: formData.get('emoji') || '📖',
          desc: formData.get('desc') || ''
        };

        const currentErrors = validate(data);
        if (Object.keys(currentErrors).length > 0) {
          crudState.errors = currentErrors;
          modal.remove();
          showModal();
          return;
        }

        if (isEdit) {
          BookModel.updateBook(book.id, data);
          showToast('Kitap güncellendi.');
        } else {
          BookModel.createBook(data);
          showToast('Kitap başarıyla eklendi.');
        }
        modal.remove();
        refresh();
      }
    });
    document.body.appendChild(modal);
  };

  showModal();
};

// -- AUTHOR TAB HANDLERS --
const handleAuthorTab = (container, refresh) => {
  let list = AuthorModel.getAuthors();
  if (crudState.searchQuery.length >= 2) {
    list = list.filter(a => (a.name + ' ' + a.surname).toLowerCase().includes(crudState.searchQuery.toLowerCase()));
  }

  const table = renderAuthorTable(list, {
    onSearch: (q) => { crudState.searchQuery = q; refresh(); },
    onEdit: (author) => openAuthorForm(author, refresh),
    onDelete: (id) => {
      if (!AuthorModel.canDeleteAuthor(id)) {
          const count = AuthorModel.getBooksByAuthor(id).length;
          showToast(`Bu yazarın ${count} kitabı var. Önce kitapları silin.`, 'error');
          return;
      }
      openConfirmModal('Yazarı Sil', 'Bu yazarı silmek istediğinizden emin misiniz?', () => {
        AuthorModel.deleteAuthor(id);
        showToast('Yazar silindi.');
        refresh();
      });
    },
    onAdd: () => openAuthorForm(null, refresh),
    pagination: { currentPage: 1, totalPages: 1, onPageChange: () => {} }
  });
  container.appendChild(table);
};

const openAuthorForm = (author, refresh) => {
  const isEdit = !!author;
  crudState.errors = {};
  
  const validate = (data) => {
    const errs = {};
    if (isEmpty(data.name)) errs.name = 'Ad zorunludur.';
    if (isEmpty(data.surname)) errs.surname = 'Soyad zorunludur.';
    if (!validateEmail(data.email)) errs.email = 'Geçerli bir e-mail giriniz.';
    if (!minLength(data.bio, 50)) errs.bio = 'Biyografi en az 50 karakter olmalıdır.';
    return errs;
  };

  const showModal = () => {
    const form = renderAuthorForm({ author, errors: crudState.errors });
    const modal = renderFormModal({
        title: isEdit ? 'Yazarı Düzenle' : 'Yeni Yazar Ekle',
        formContent: form,
        onSave: () => {
            const formData = new FormData(document.getElementById('author-form'));
            const data = Object.fromEntries(formData.entries());
            const currentErrors = validate(data);
            if (Object.keys(currentErrors).length > 0) {
              crudState.errors = currentErrors;
              modal.remove();
              showModal();
              return;
            }
            if (isEdit) AuthorModel.updateAuthor(author.id, data);
            else AuthorModel.createAuthor(data);
            modal.remove();
            showToast('Yazar kaydedildi.');
            refresh();
        }
    });
    document.body.appendChild(modal);
  };
  showModal();
};

// -- PUBLISHER TAB HANDLERS --
const handlePublisherTab = (container, refresh) => {
  let list = PublisherModel.getPublishers();
  const table = renderPublisherTable(list, {
    onSearch: (q) => { crudState.searchQuery = q; refresh(); },
    onEdit: (pub) => openPublisherForm(pub, refresh),
    onDelete: (id) => {
        if (!PublisherModel.canDeletePublisher(id)) {
             showToast('Bu yayınevinin kitapları var, silinemez.', 'error');
             return;
        }
        openConfirmModal('Yayınevini Sil', 'Silmek istediğinize emin misiniz?', () => {
            PublisherModel.deletePublisher(id);
            refresh();
        });
    },
    onAdd: () => openPublisherForm(null, refresh),
    pagination: { currentPage: 1, totalPages: 1, onPageChange: () => {} }
  });
  container.appendChild(table);
};

const openPublisherForm = (publisher, refresh) => {
    const isEdit = !!publisher;
    const showModal = () => {
        const form = renderPublisherForm({ publisher, errors: crudState.errors });
        const modal = renderFormModal({
            title: isEdit ? 'Yayınevini Düzenle' : 'Yeni Yayınevi Ekle',
            formContent: form,
            onSave: () => {
                const formData = new FormData(document.getElementById('publisher-form'));
                const data = Object.fromEntries(formData.entries());
                if (isEmpty(data.name)) {
                    crudState.errors = { name: 'İsim zorunludur' };
                    modal.remove(); showModal(); return;
                }
                if (isEdit) PublisherModel.updatePublisher(publisher.id, data);
                else PublisherModel.createPublisher(data);
                modal.remove(); refresh();
            }
        });
        document.body.appendChild(modal);
    };
    showModal();
};

// -- CUSTOMER TAB HANDLERS --
const handleCustomerTab = (container, refresh) => {
    let list = CustomerModel.getCustomers();
    const table = renderCustomerTable(list, {
        onSearch: (q) => { crudState.searchQuery = q; refresh(); },
        onEdit: (cust) => openCustomerForm(cust, refresh),
        onDelete: (id) => openConfirmModal('Müşteriyi Sil', 'Emin misiniz?', () => { CustomerModel.deleteCustomer(id); refresh(); }),
        onAdd: () => openCustomerForm(null, refresh),
        pagination: { currentPage: 1, totalPages: 1, onPageChange: () => {} }
    });
    container.appendChild(table);
};

const openCustomerForm = (customer, refresh) => {
    const isEdit = !!customer;
    const showModal = () => {
        const form = renderCustomerForm({ addresses, customer, errors: crudState.errors });
        const modal = renderFormModal({
            title: isEdit ? 'Müşteriyi Düzenle' : 'Yeni Müşteri Ekle',
            formContent: form,
            onSave: () => {
                const formData = new FormData(document.getElementById('customer-form'));
                const data = Object.fromEntries(formData.entries());
                if (isEmpty(data.name) || !validatePhone(data.phone)) {
                     crudState.errors = { phone: 'Geçersiz telefon' };
                     modal.remove(); showModal(); return;
                }
                if (isEdit) CustomerModel.updateCustomer(customer.id, data);
                else CustomerModel.createCustomer(data);
                modal.remove(); refresh();
            }
        });
        document.body.appendChild(modal);
    };
    showModal();
};

// -- ORDER TAB HANDLERS --
const handleOrderTab = (container, refresh) => {
    let list = OrderModel.getOrders();
    const table = renderOrderTable(list, {
        onSearch: (q) => { crudState.searchQuery = q; refresh(); },
        onUpdateStatus: (id, status) => {
            OrderModel.updateOrderStatus(id, status);
            showToast('Sipariş durumu güncellendi.');
            refresh();
        },
        pagination: { currentPage: 1, totalPages: 1, onPageChange: () => {} }
    });
    container.appendChild(table);
};

const openConfirmModal = (title, message, onConfirm) => {
  const modal = renderConfirmModal({ title, message, onConfirm });
  document.body.appendChild(modal);
};
