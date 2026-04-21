/**
 * @file bookModel.js
 * @description Kitap verilerini işlemekten sorumlu model.
 * SRP: Sadece kitap verilerini filtreleme, sıralama ve getirme işlerini yapar.
 */
import { books as dataBooks, authors as dataAuthors, publishers as dataPublishers } from './data.js';
import { safeGet, safeSet } from '../utils/storage.js';
import { generateId } from '../utils/idGenerator.js';

/**
 * Mevcut kitap listesini localStorage öncelikli getirir.
 */
export const getBooksRaw = () => {
  const stored = safeGet('kd_books');
  return stored || dataBooks;
};

/**
 * Tüm kitapları yazar ve yayıncı bilgileriyle birleştirerek getirir.
 */
export const getBooks = () => {
  const books = getBooksRaw();
  const authors = safeGet('kd_authors') || dataAuthors;
  const publishers = safeGet('kd_publishers') || dataPublishers;

  return books.map(book => ({
    ...book,
    author: authors.find(a => a.id === book.authorId),
    publisher: publishers.find(p => p.id === book.publisherId)
  }));
};

/**
 * ID'ye göre kitap detayını getirir.
 */
export const getBook = (id) => {
  const books = getBooks();
  // id can be numeric or string (KTXX)
  return books.find(b => b.id.toString() === id.toString()) || null;
};

// CRUD Operations
export const createBook = (bookData) => {
  const books = getBooksRaw();
  // Ensure we compare numerically or as string
  const newId = generateId(books, 'KT');
  const newBook = { ...bookData, id: newId };
  safeSet('kd_books', [...books, newBook]);
  return newBook;
};

export const updateBook = (id, bookData) => {
  const books = getBooksRaw();
  const index = books.findIndex(b => b.id.toString() === id.toString());
  if (index !== -1) {
    books[index] = { ...bookData, id }; // Keep original ID
    safeSet('kd_books', books);
    return books[index];
  }
  return null;
};

export const deleteBook = (id) => {
  const books = getBooksRaw();
  const filtered = books.filter(b => b.id.toString() !== id.toString());
  safeSet('kd_books', filtered);
  
  // Cleanup related data
  const favs = safeGet('kd_favs') || [];
  safeSet('kd_favs', favs.filter(favId => favId.toString() !== id.toString()));
  
  const cart = safeGet('kd_cart') || [];
  safeSet('kd_cart', cart.filter(item => item.id.toString() !== id.toString()));
  
  const reviews = safeGet('kd_reviews') || [];
  safeSet('kd_reviews', reviews.filter(rev => rev.bookId !== id));
};

/**
 * Kitap arama (başlık veya yazar adı).
 */
export const searchBooks = (query) => {
  const q = query.toLowerCase();
  return getBooks().filter(book => {
    const titleMatch = book.title.toLowerCase().includes(q);
    const authorName = book.author ? (book.author.name + (book.author.surname ? ' ' + book.author.surname : '')).toLowerCase() : '';
    const authorMatch = authorName.includes(q);
    return titleMatch || authorMatch;
  });
};

/**
 * Kategoriye göre filtreleme.
 */
export const filterByCategory = (category) => {
  if (!category || category === 'Tümü') return getBooks();
  return getBooks().filter(book => book.category === category);
};

/**
 * Kitapları sıralama.
 */
export const sortBooks = (bookList, sortType) => {
  const sorted = [...bookList];
  switch (sortType) {
    case 'price-asc': return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc': return sorted.sort((a, b) => b.price - a.price);
    case 'name-asc': return sorted.sort((a, b) => a.title.localeCompare(b.title, 'tr'));
    case 'date-desc': return sorted.sort((a, b) => b.date.localeCompare(a.date));
    default: return sorted;
  }
};
