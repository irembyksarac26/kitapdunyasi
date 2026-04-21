/**
 * @file dom.js
 * @description DOM manipülasyonu için yardımcı fonksiyonlar.
 * SRP: DOM elemanı oluşturma ve olay bağlama işlemlerini kolaylaştırır.
 */

/**
 * Element oluşturur.
 * @param {string} tag 
 * @param {object} props 
 * @param {...any} children 
 * @returns {HTMLElement}
 */
export const el = (tag, props = {}, ...children) => {
  const element = document.createElement(tag);
  
  Object.entries(props).forEach(([key, value]) => {
    if (key === 'className') {
      element.className = value;
    } else if (key === 'style' && typeof value === 'object') {
      Object.assign(element.style, value);
    } else if (key.startsWith('on') && typeof value === 'function') {
      element.addEventListener(key.toLowerCase().substring(2), value);
    } else if (key === 'value' || key === 'checked' || key === 'disabled') {
      element[key] = value;
    } else {
      element.setAttribute(key, value);
    }
  });

  children.forEach(child => {
    if (child === null || child === undefined) return;
    if (typeof child === 'string' || typeof child === 'number') {
      element.appendChild(document.createTextNode(child.toString()));
    } else {
      element.appendChild(child);
    }
  });

  return element;
};

/**
 * Olay bağlayıcı.
 * @param {string} selector 
 * @param {string} event 
 * @param {function} handler 
 */
export const on = (selector, event, handler) => {
  const elements = document.querySelectorAll(selector);
  elements.forEach(element => element.addEventListener(event, handler));
};
