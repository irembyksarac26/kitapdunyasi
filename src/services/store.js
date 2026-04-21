/**
 * @file store.js
 * @description Uygulama merkezi state yönetimi.
 * SRP: Sadece uygulama verilerini (state) tutar ve güncelleme metodları sunar.
 */

const initialState = {
  page: 'home',
  currentId: null,
  searchQuery: '',
  category: 'Tümü',
  sort: 'default',
  isAdmin: false,
  isDark: localStorage.getItem('kd_dark') === 'true'
};

let state = { ...initialState };
let observers = [];

/**
 * Mevcut state'i getirir.
 */
export const getState = () => state;

/**
 * State'i günceller ve tüm aboneleri bilgilendirir.
 * @param {Object} newState 
 */
export const setState = (newState) => {
  state = { ...state, ...newState };
  notifyObservers();
};

/**
 * State değişimlerini dinlemek için abone olur.
 * @param {Function} fn 
 */
export const subscribe = (fn) => {
  observers.push(fn);
  return () => {
    observers = observers.filter(observer => observer !== fn);
  };
};

/**
 * Tüm aboneleri state değişimi hakkında bilgilendirir.
 */
const notifyObservers = () => {
  observers.forEach(fn => fn(state));
};
