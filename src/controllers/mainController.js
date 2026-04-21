/**
 * @file mainController.js
 * @description Uygulama genelinde paylaşılan iş mantığı.
 * SRP: Model ile View arasındaki etkileşimi yönetir (MVC - Controller).
 */
import * as BookModel from '../models/bookModel.js';
import * as CartModel from '../models/cartModel.js';
import * as FavModel from '../models/favModel.js';
import * as ReviewModel from '../models/reviewModel.js';
import { setState, getState } from '../services/store.js';
import { showToast } from '../views/components.js';

/**
 * Kitabı sepete ekler ve bildirim gösterir.
 */
export const addToCart = (book) => {
  CartModel.addToCart(book);
  showToast(`${book.title} sepete eklendi.`);
  setState({}); // View güncellemesini tetikle
};

/**
 * Kitabı favorilere ekler/çıkarır.
 */
export const toggleFav = (bookId) => {
  FavModel.toggleFav(bookId);
  setState({});
};

/**
 * Yeni yorum ekler.
 */
export const addReview = (review) => {
  ReviewModel.addReview(review);
  showToast('Yorumunuz kaydedildi.');
  setState({});
};

/**
 * Arama işlemini yönetir.
 */
export const search = (query) => {
  setState({ searchQuery: query, page: 'home' });
};

/**
 * Aramayı sıfırlar.
 */
export const resetSearch = () => {
  setState({ searchQuery: '', category: 'Tümü', page: 'home' });
};

/**
 * Navigasyon (Sayfa değişimi).
 */
export const navigate = (page, id = null) => {
  window.scrollTo(0, 0);
  setState({ page, currentId: id });
};

/**
 * Tema değişimi (Dark/Light).
 */
export const toggleTheme = () => {
  const { isDark } = getState();
  const nextDark = !isDark;
  localStorage.setItem('kd_dark', nextDark);
  setState({ isDark: nextDark });
};

/**
 * Sıralama kriteryumunu günceller.
 */
export const setSort = (sort) => {
  setState({ sort });
};

/**
 * Kategori filtresini günceller.
 */
export const setCategory = (category) => {
  setState({ category });
};
