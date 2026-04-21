/**
 * @file favController.js
 * @description Favori olaylarını yöneten denetleyici.
 */
import * as FavModel from '../models/favModel.js';

export const toggleFav = (bookId, callback) => {
  FavModel.toggleFav(bookId);
  if (callback) callback();
};
