/**
 * @file format.js
 * @description Yardımcı biçimlendirme fonksiyonları (Fiyat, Tarih).
 * SRP: Sadece veri formatlamadan sorumlu.
 */

/**
 * Fiyatı Türk Lirası (TRY) formatına çevirir.
 * @param {number} price 
 * @returns {string} örn: "145,00 ₺"
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format(price);
};

/**
 * YYYYMMDD formatındaki tarihi DD.MM.YYYY formatına çevirir.
 * @param {string} dateStr 
 * @returns {string}
 */
export const formatDate = (dateStr) => {
  if (!dateStr || dateStr.length !== 8) return dateStr;
  const year = dateStr.substring(0, 4);
  const month = dateStr.substring(4, 6);
  const day = dateStr.substring(6, 8);
  return `${day}.${month}.${year}`;
};
