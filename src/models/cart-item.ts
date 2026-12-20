import type BaseProduct from "./base-product";

export interface CartItem {
  product: BaseProduct;
  count: number;
  marked: boolean;
}
