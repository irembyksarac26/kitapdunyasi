/**
 * @file orderModel.js
 * @description Sipariş verilerini işlemekten sorumlu model.
 */
import { orders as dataOrders, orderItems, books as dataBooks, customers as dataCustomers } from './data.js';
import { safeGet, safeSet } from '../utils/storage.js';

export const getOrdersRaw = () => {
  const stored = safeGet('kd_orders');
  return stored || dataOrders;
};

export const getOrders = () => {
  const orders = getOrdersRaw();
  const books = safeGet('kd_books') || dataBooks;
  const customers = safeGet('kd_customers') || dataCustomers;

  return orders.map(order => ({
    ...order,
    customer: customers.find(c => c.id === order.customerId),
    items: orderItems.filter(item => item.orderId === order.id).map(item => ({
      ...item,
      book: books.find(b => b.id === item.bookId)
    }))
  }));
};

export const updateOrderStatus = (id, status) => {
  const orders = getOrdersRaw();
  const index = orders.findIndex(o => o.id === id);
  if (index !== -1) {
    orders[index].status = status;
    safeSet('kd_orders', orders);
    return orders[index];
  }
  return null;
};

export const getOrderItemsByBook = (bookId) => {
  return orderItems.filter(item => item.bookId === bookId).map(item => {
    const order = orders.find(o => o.id === item.orderId);
    return {
      ...item,
      order,
      customer: order ? customers.find(c => c.id === order.customerId) : null
    };
  });
};
