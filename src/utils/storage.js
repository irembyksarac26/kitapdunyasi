/**
 * @file storage.js
 * @description LocalStorage erişimi için try/catch sarmallı güvenli yardımcılar.
 * SRP: Sadece kalıcı veri depolama işlemlerinden sorumlu.
 */

/**
 * LocalStorage'dan güvenli veri okuma.
 * @param {string} key 
 * @param {any} defaultValue 
 */
export const safeGet = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`LocalStorage okuma hatası (${key}):`, error);
    return defaultValue;
  }
};

/**
 * LocalStorage'a güvenli veri yazma.
 * @param {string} key 
 * @param {any} value 
 */
export const safeSet = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`LocalStorage yazma hatası (${key}):`, error);
  }
};
