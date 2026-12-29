export async function fetchOrders() {
  const response = await fetch('/orders');
  if (!response.ok) throw new Error('Request failed');
  return response.json();
}
