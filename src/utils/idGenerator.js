/**
 * @file idGenerator.js
 * @description Mevcut ID'leri takip ederek bir sonraki ID'yi üretir.
 */

/**
 * Yeni ID üretir (Prefix + 2 haneli sayı)
 * @param {Array} data - Mevcut veri dizisi
 * @param {string} prefix - Örnek: 'KT', 'YZ'
 * @returns {string}
 */
export const generateId = (data, prefix) => {
  if (!data || data.length === 0) return `${prefix}01`;

  const ids = data
    .map(item => item.id.toString())
    .filter(id => id.startsWith(prefix))
    .map(id => parseInt(id.substring(prefix.length)))
    .filter(num => !isNaN(num));

  const maxId = ids.length > 0 ? Math.max(...ids) : 0;
  const nextId = maxId + 1;
  
  return `${prefix}${nextId.toString().padStart(2, '0')}`;
};
