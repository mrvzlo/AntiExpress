import { cartStore } from "../header/cart/cart";
import type BaseProduct from "../models/base-product";
import { ProductIcon } from "../models/product.type";
import { compactNumber } from "../shared/compact-number";
import "./product-card.css";
import { Stars } from "./stars";

export function ProductCard({ product }: { product: BaseProduct }) {
  const finalPrice = (product.price * (1 - product.sale)).toFixed(2);
  const discount = Math.floor(product.sale * 100);
  const icon = ProductIcon(product.category);
  const add = cartStore.add.bind(cartStore);
  const imgStyle = { "--color-a": getAColor(+product.id), "--color-b": getBColor(+product.id) } as React.CSSProperties;

  return (
    <div className="card">
      <div className="title">{product.title}</div>
      <div className="img" style={imgStyle}>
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

function getAColor(num: number) {
  const h = (num % 360) / 360;
  const [r, g, b] = hslToRgb(h, 0.75, 0.15);
  return "rgba(" + [r, g, b].join(",") + ")";
}

function getBColor(num: number) {
  num -= num % 360;
  num /= 360;
  const h = (num % 360) / 360;
  const [r, g, b] = hslToRgb(h, 0.75, 0.15);
  return "rgba(" + [r, g, b].join(",") + ")";
}

function hslToRgb(h: number, q: number, p: number) {
  let r, g, b;

  r = hueToRgb(p, q, h + 1 / 3);
  g = hueToRgb(p, q, h);
  b = hueToRgb(p, q, h - 1 / 3);

  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}

function hueToRgb(p: number, q: number, t: number) {
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
}
