/**
 * @file reviewController.js
 * @description Yorum gönderme olaylarını yöneten denetleyici.
 */
import * as ReviewModel from '../models/reviewModel.js';
import { showToast } from '../views/components.js';

export const submitReview = (review, callback) => {
  ReviewModel.addReview(review);
  showToast('Yorumunuz için teşekkürler!');
  if (callback) callback();
};
