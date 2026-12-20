import type BaseProduct from "../../models/base-product";
import type { CartItem } from "../../models/cart-item";
import { Notifier } from "../../models/notifier";

class Cart extends Notifier {
  private items: CartItem[] = [];

  getAll = () => this.items;

  getTotalPrice = () => this.items.reduce((total, item) => total + item.product.price * item.count, 0);

  getCount = () => {
    const count = this.items.reduce((total, item) => total + item.count, 0);
    return count < 100 ? count : "99+";
  };

  add = (product: BaseProduct) => {
    const existing = this.items.findIndex((item) => item.product.id === product.id);
    if (existing >= 0) return this.inc(existing);
    this.items.push({ product, count: 1, marked: true });
    this.notify();
  };

  inc = (id: number) => {
    this.items[id].count++;
    this.notify();
  };

  reduce = (id: number) => {
    if (this.items[id].count === 1) return this.remove(id);
    this.items[id].count--;
    this.notify();
  };

  remove = (id: number) => {
    this.items.splice(id, 1);
    this.notify();
  };
}

export const cartStore = new Cart();
