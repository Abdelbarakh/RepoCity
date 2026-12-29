import { fetchOrders } from './client';
export async function showOrders() {
  return await fetchOrders();
}
