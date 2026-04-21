/**
 * @file searchController.js
 * @description Arama, filtreleme ve sıralama mantığını yöneten denetleyici.
 */
import { searchBooks, filterByCategory, sortBooks } from '../models/bookModel.js';

export const getFilteredBooks = (params) => {
  const { query, category, sort } = params;
  
  let result = query ? searchBooks(query) : filterByCategory(category);
  result = sortBooks(result, sort);
  
  return result;
};
