/**
 * @file validator.js
 * @description Form doğrulama kuralları.
 */

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  // Format: 0532 000 0000
  const re = /^05\d{2} \d{3} \d{4}$/;
  return re.test(phone);
};

export const isEmpty = (val) => {
  if (val === null || val === undefined) return true;
  if (typeof val === 'string') return val.trim().length === 0;
  return false;
};

export const minLength = (val, min) => {
  return val && val.toString().trim().length >= min;
};

export const isPositive = (val) => {
  const num = parseFloat(val);
  return !isNaN(num) && num > 0;
};
