/**
 * @file publisherModel.js
 * @description Yayıncı verilerini işlemekten sorumlu model.
 */
import { publishers as dataPublishers, books as dataBooks } from './data.js';
import { safeGet, safeSet } from '../utils/storage.js';
import { generateId } from '../utils/idGenerator.js';

export const getPublishers = () => {
  const stored = safeGet('kd_publishers');
  return stored || dataPublishers;
};

export const getPublisher = (id) => getPublishers().find(p => p.id.toString() === id.toString());

export const getBooksByPublisher = (publisherId) => {
  const books = safeGet('kd_books') || dataBooks;
  return books.filter(b => b.publisherId === publisherId);
};

// CRUD Operations
export const createPublisher = (publisherData) => {
  const publishers = getPublishers();
  const newId = generateId(publishers, 'YY');
  const newPublisher = { ...publisherData, id: newId };
  safeSet('kd_publishers', [...publishers, newPublisher]);
  return newPublisher;
};

export const updatePublisher = (id, publisherData) => {
  const publishers = getPublishers();
  const index = publishers.findIndex(p => p.id.toString() === id.toString());
  if (index !== -1) {
    publishers[index] = { ...publisherData, id }; // Keep original ID
    safeSet('kd_publishers', publishers);
    return publishers[index];
  }
  return null;
};

export const canDeletePublisher = (id) => {
  const books = getBooksByPublisher(id.toString());
  return books.length === 0;
};

export const deletePublisher = (id) => {
  const publishers = getPublishers();
  const filtered = publishers.filter(p => p.id.toString() !== id.toString());
  safeSet('kd_publishers', filtered);
};
