/**
 * @file customerModel.js
 * @description Müşteri ve adres zinciri (JOIN) verilerini işleyen model.
 * SRP: Müşteri verilerini ve ilişkili adres verilerini birleştirmekten sorumlu.
 */
import { customers as dataCustomers, addresses as dataAddresses, streets, cities, states, countries } from './data.js';
import { safeGet, safeSet } from '../utils/storage.js';
import { generateId } from '../utils/idGenerator.js';

/**
 * Adres zincirini çözer (Address -> Street -> City -> State -> Country).
 */
export const resolveAddress = (addressId) => {
  const addresses = safeGet('kd_addresses') || dataAddresses;
  const addr = addresses.find(a => a.id === addressId);
  if (!addr) return null;

  const street = streets.find(s => s.id === addr.streetId);
  const city = street ? cities.find(c => c.id === street.cityId) : null;
  const state = city ? states.find(s => s.id === city.stateId) : null;
  const country = state ? countries.find(c => c.id === state.countryId) : null;

  return {
    ...addr,
    street,
    city,
    state,
    country
  };
};

export const getCustomersRaw = () => {
  const stored = safeGet('kd_customers');
  return stored || dataCustomers;
};

export const getCustomers = () => {
  return getCustomersRaw().map(cust => ({
    ...cust,
    address: resolveAddress(cust.addressId)
  }));
};

export const getCustomer = (id) => {
  const cust = getCustomersRaw().find(c => c.id.toString() === id.toString());
  if (!cust) return null;
  return {
    ...cust,
    address: resolveAddress(cust.addressId)
  };
};

// CRUD Operations
export const createCustomer = (customerData) => {
  const customers = getCustomersRaw();
  const newId = generateId(customers, 'MU');
  const newCustomer = { ...customerData, id: newId };
  safeSet('kd_customers', [...customers, newCustomer]);
  return newCustomer;
};

export const updateCustomer = (id, customerData) => {
  const customers = getCustomersRaw();
  const index = customers.findIndex(c => c.id.toString() === id.toString());
  if (index !== -1) {
    customers[index] = { ...customerData, id };
    safeSet('kd_customers', customers);
    return customers[index];
  }
  return null;
};

export const deleteCustomer = (id) => {
  const customers = getCustomersRaw();
  const filtered = customers.filter(c => c.id.toString() !== id.toString());
  safeSet('kd_customers', filtered);
};
