/**
 * @file router.js
 * @description Sayfa yönlendirme ve ana uygulama router'ı.
 * SRP: State değişimini dinler ve doğru View'ı DOM'a basar.
 * MVC: Bu dosya View-Controller arasındaki köprüyü kuran Router görevini üstlenir.
 */
import { el } from '../utils/dom.js';
import { renderHeader } from '../views/headerView.js';
import { renderHome } from '../views/homeView.js';
import { renderBookDetail } from '../views/bookDetailView.js';
import { renderAuthorsList } from '../views/authorsListView.js';
import { renderAuthor } from '../views/authorView.js';
import { renderPublishersList } from '../views/publishersListView.js';
import { renderPublisher } from '../views/publisherView.js';
import { renderCart } from '../views/cartView.js';
import { renderFavs } from '../views/favView.js';
import { renderOrders } from '../views/ordersView.js';
import { renderCustomers } from '../views/customersView.js';
import { renderAdmin } from '../views/adminView.js';
import { renderAdminLogin } from '../views/adminLoginView.js';
import { renderAdminCrud } from './admin/crudController.js';
import { showToast } from '../views/components.js';

import * as Store from '../services/store.js';
import * as Controller from './mainController.js';

import * as BookModel from '../models/bookModel.js';
import * as AuthorModel from '../models/authorModel.js';
import * as PublisherModel from '../models/publisherModel.js';
import * as CartModel from '../models/cartModel.js';
import * as FavModel from '../models/favModel.js';
import * as CustomerModel from '../models/customerModel.js';
import * as OrderModel from '../models/orderModel.js';

const appContainer = document.getElementById('app');

/**
 * Uygulama render döngüsü.
 * SRP: Sadece state'e göre UI'ı basar.
 */
const renderApp = () => {
  const state = Store.getState();

  if (state.isDark) {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }

  // DOM'u temizle
  appContainer.innerHTML = '';

  // Header Render (Controller metodlarını callback olarak geçer)
  const header = renderHeader({
    currentPage: state.page,
    searchQuery: state.searchQuery,
    isAdmin: state.isAdmin,
    onSearch: Controller.search,
    onResetSearch: Controller.resetSearch,
    onNavigate: Controller.navigate,
    onToggleTheme: Controller.toggleTheme
  });
  appContainer.appendChild(header);

  const main = el('main', { className: 'container' });
  appContainer.appendChild(main);

  // Router Switch (State -> View eşleşmesi)
  let viewContent;
  switch (state.page) {
    case 'home':
      let books = state.searchQuery 
        ? BookModel.searchBooks(state.searchQuery) 
        : BookModel.filterByCategory(state.category);
      
      books = BookModel.sortBooks(books, state.sort);
      
      viewContent = renderHome(books, {
        onSort: Controller.setSort,
        onFilter: Controller.setCategory,
        onCardClick: (id) => Controller.navigate('book-detail', id),
        onAddToCart: Controller.addToCart,
        onToggleFav: Controller.toggleFav,
        currentSort: state.sort,
        currentFilter: state.category
      });
      break;

    case 'book-detail':
      const book = BookModel.getBook(state.currentId);
      viewContent = renderBookDetail(book, {
        onAddToCart: Controller.addToCart,
        onAddReview: Controller.addReview
      });
      break;

    case 'authors':
      viewContent = renderAuthorsList(AuthorModel.getAuthors(), {
        onAuthorClick: (id) => Controller.navigate('author-detail', id)
      });
      break;

    case 'author-detail':
      const author = AuthorModel.getAuthor(state.currentId);
      const authorBooks = BookModel.getBooksByAuthor(state.currentId);
      viewContent = renderAuthor(author, authorBooks, {
        onCardClick: (id) => Controller.navigate('book-detail', id),
        onAddToCart: Controller.addToCart,
        onToggleFav: Controller.toggleFav
      });
      break;

    case 'publishers':
      viewContent = renderPublishersList(PublisherModel.getPublishers(), {
        onPublisherClick: (id) => Controller.navigate('publisher-detail', id)
      });
      break;

    case 'publisher-detail':
      const publisher = PublisherModel.getPublisher(state.currentId);
      const publisherBooks = BookModel.getBooksByPublisher(state.currentId);
      viewContent = renderPublisher(publisher, publisherBooks, {
        onCardClick: (id) => Controller.navigate('book-detail', id),
        onAddToCart: Controller.addToCart,
        onToggleFav: Controller.toggleFav
      });
      break;

    case 'cart':
      viewContent = renderCart(CartModel.getCart(), {
        onUpdateQty: (id, q) => {
          CartModel.updateQty(id, q);
          renderApp();
        },
        onRemove: (id) => {
          CartModel.removeFromCart(id);
          renderApp();
        },
        onCheckout: () => {
          CartModel.clearCart();
          showToast('Siparişiniz başarıyla alındı!');
          Controller.navigate('orders');
        },
        onNavigate: Controller.navigate
      });
      break;

    case 'favs':
      const favIds = FavModel.getFavs();
      const favBooks = BookModel.getBooks().filter(b => favIds.includes(b.id));
      viewContent = renderFavs(favBooks, {
        onCardClick: (id) => Controller.navigate('book-detail', id),
        onAddToCart: Controller.addToCart,
        onToggleFav: Controller.toggleFav
      });
      break;

    case 'orders':
      viewContent = renderOrders(OrderModel.getOrders());
      break;

    case 'customers':
      viewContent = renderCustomers(CustomerModel.getCustomers());
      break;

    case 'admin':
      if (!state.isAdmin) {
        viewContent = renderAdminLogin({
          onLogin: (pw) => {
            if (pw === 'admin') {
              Store.setState({ isAdmin: true });
            } else {
              showToast('Hatalı şifre!', 'error');
            }
          }
        });
      } else {
        renderAdminCrud(main, 
          () => { Store.setState({ isAdmin: false }); Controller.navigate('home'); },
          () => {
            const data = {
              books: BookModel.getBooksRaw(),
              authors: AuthorModel.getAuthors(),
              publishers: PublisherModel.getPublishers(),
              customers: CustomerModel.getCustomersRaw(),
              orders: OrderModel.getOrdersRaw()
            };
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'kitap-dunyasi-export.json';
            a.click();
            showToast('JSON başarıyla dışa aktarıldı.');
          },
          () => {
            localStorage.removeItem('kd_books');
            localStorage.removeItem('kd_authors');
            localStorage.removeItem('kd_publishers');
            localStorage.removeItem('kd_customers');
            localStorage.removeItem('kd_orders');
            showToast('Veriler sıfırlandı, orijinal listeye dönüldü.');
            renderApp();
          }
        );
        return; 
      }
      break;

    default:
      viewContent = el('div', {}, 'Sayfa bulunamadı.');
  }

  main.appendChild(viewContent);

  // Footer Render
  const footer = el('footer', { className: 'main-footer' }, 
    el('div', { className: 'container' },
      el('div', { className: 'footer-content' },
        el('div', {}, '© 2024 KitapDünyası - Tüm Hakları Saklıdır.'),
        el('div', { className: 'footer-payments' }, 'Kredi Kartı | Kapıda Ödeme | Havale')
      )
    )
  );
  appContainer.appendChild(footer);
};

export const navigate = Controller.navigate;

/**
 * Uygulamayı başlatır ve state değişimlerine abone olur.
 */
export const initApp = () => {
  Store.subscribe(renderApp);
  renderApp();
};
