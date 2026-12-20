import { cartStore } from "../header/cart/cart";
import type BaseProduct from "../models/base-product";
import { ProductIcon } from "../models/product.type";
import { compactNumber } from "../shared/compact-number";
import "./product-card.css";
import { Stars } from "./stars";
import { Marquee } from "./marquee";

export function ProductCard({ product }: { product: BaseProduct }) {
  var finalPrice = (product.price * (1 - product.sale)).toFixed(2);
  var discount = Math.floor(product.sale * 100);
  var icon = ProductIcon(product.category);
  const add = cartStore.add.bind(cartStore);

  return (
    <div className="card">
      <div className="title">
        <Marquee text={product.title}></Marquee>
      </div>
      <div className="img">
        <i className={icon}></i>
      </div>
      <div>
        <span className="price">
          {finalPrice} <i className="fa-solid fa-austral-sign"></i>
        </span>
        <span className="discount">-{discount}%</span>
      </div>
      <div className="info">
        {Stars(product.rating)} | {compactNumber(product.sold)} sold
      </div>
      <div className="cart" onClick={() => add(product)}>
        <i className="fa-solid fa-cart-plus"></i>
      </div>
    </div>
  );
}
