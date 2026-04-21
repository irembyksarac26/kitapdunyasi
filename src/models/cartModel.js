/**
 * @file cartModel.js
 * @description Sepet işlemlerini yöneten model.
 * SRP: Sepet verilerini LocalStorage üzerinden yönetir.
 */
import { safeGet, safeSet } from '../utils/storage.js';

const STORAGE_KEY = 'kd_cart';

export const getCart = () => safeGet(STORAGE_KEY, []);

export const addToCart = (book) => {
  const cart = getCart();
  const index = cart.findIndex(item => item.id === book.id);
  
  if (index > -1) {
    cart[index].qty += 1;
  } else {
    cart.push({ ...book, qty: 1 });
  }
  
  safeSet(STORAGE_KEY, cart);
  return cart;
};

export const removeFromCart = (bookId) => {
  const cart = getCart().filter(item => item.id !== bookId);
  safeSet(STORAGE_KEY, cart);
  return cart;
};

export const updateQty = (bookId, qty) => {
  const cart = getCart();
  const index = cart.findIndex(item => item.id === bookId);
  
  if (index > -1) {
    cart[index].qty = Math.max(1, qty);
    safeSet(STORAGE_KEY, cart);
  }
  
  return cart;
};

export const clearCart = () => {
  safeSet(STORAGE_KEY, []);
  return [];
};
