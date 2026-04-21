/**
 * @file authorModel.js
 * @description Yazar verilerini işlemekten sorumlu model.
 */
import { authors as dataAuthors, books as dataBooks } from './data.js';
import { safeGet, safeSet } from '../utils/storage.js';
import { generateId } from '../utils/idGenerator.js';

export const getAuthors = () => {
  const stored = safeGet('kd_authors');
  return stored || dataAuthors;
};

export const getAuthor = (id) => getAuthors().find(a => a.id.toString() === id.toString());

export const getBooksByAuthor = (authorId) => {
  const books = safeGet('kd_books') || dataBooks;
  return books.filter(b => b.authorId === authorId);
};

// CRUD Operations
export const createAuthor = (authorData) => {
  const authors = getAuthors();
  const newId = generateId(authors, 'YZ');
  const newAuthor = { ...authorData, id: newId };
  safeSet('kd_authors', [...authors, newAuthor]);
  return newAuthor;
};

export const updateAuthor = (id, authorData) => {
  const authors = getAuthors();
  const index = authors.findIndex(a => a.id.toString() === id.toString());
  if (index !== -1) {
    authors[index] = { ...authorData, id }; // Keep ID as string or number
    safeSet('kd_authors', authors);
    return authors[index];
  }
  return null;
};

export const canDeleteAuthor = (id) => {
  const books = getBooksByAuthor(id.toString());
  return books.length === 0;
};

export const deleteAuthor = (id) => {
  const authors = getAuthors();
  const filtered = authors.filter(a => a.id.toString() !== id.toString());
  safeSet('kd_authors', filtered);
};
