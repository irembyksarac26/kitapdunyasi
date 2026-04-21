/**
 * @file favModel.js
 * @description Favori kitap işlemlerini yöneten model.
 */
import { safeGet, safeSet } from '../utils/storage.js';

const STORAGE_KEY = 'kd_favs';

export const getFavs = () => safeGet(STORAGE_KEY, []);

export const toggleFav = (bookId) => {
  const favs = getFavs();
  const index = favs.indexOf(bookId);
  
  if (index > -1) {
    favs.splice(index, 1);
  } else {
    favs.push(bookId);
  }
  
  safeSet(STORAGE_KEY, favs);
  return favs;
};

export const isFav = (bookId) => {
  return getFavs().includes(bookId);
};
