/**
 * @file cartController.js
 * @description Sepet olaylarını yöneten denetleyici.
 */
import * as CartModel from '../models/cartModel.js';
import { showToast } from '../views/components.js';

export const addToCart = (book, callback) => {
  CartModel.addToCart(book);
  showToast(`${book.title} sepete eklendi.`);
  if (callback) callback();
};

export const updateQty = (bookId, qty, callback) => {
  CartModel.updateQty(bookId, qty);
  if (callback) callback();
};

export const removeFromCart = (bookId, callback) => {
  CartModel.removeFromCart(bookId);
  if (callback) callback();
};
