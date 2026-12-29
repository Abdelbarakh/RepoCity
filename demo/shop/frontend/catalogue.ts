import { total } from './cart';
export function subtotal(items: {price:number}[]) {
  return total(items);
}
