/**
 * @file reviewModel.js
 * @description Kitap yorumlarını ve puanlarını yöneten model.
 */
import { safeGet, safeSet } from '../utils/storage.js';

const STORAGE_KEY = 'kd_reviews';

export const getReviews = () => safeGet(STORAGE_KEY, []);

export const getReviewsByBook = (bookId) => {
  return getReviews().filter(r => r.bookId === bookId);
};

export const addReview = (review) => {
  const reviews = getReviews();
  reviews.push({
    ...review,
    id: Date.now(),
    date: new Date().toISOString()
  });
  safeSet(STORAGE_KEY, reviews);
  return reviews;
};

export const getAvgRating = (bookId) => {
  const bookReviews = getReviewsByBook(bookId);
  if (bookReviews.length === 0) return 0;
  const sum = bookReviews.reduce((acc, r) => acc + r.rating, 0);
  return (sum / bookReviews.length).toFixed(1);
};
