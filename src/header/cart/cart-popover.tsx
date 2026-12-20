import { useSyncExternalStore } from "react";
import { cartStore } from "./cart";
import "./cart-popover.css";

export function CartPopover() {
  const cartItems = useSyncExternalStore(cartStore.subscribe, cartStore.getAll);

  return (
    <div className="cart-popover">
      {cartItems.map((item) => (
        <div>
          {item.count > 1 && <div className="count">{item.count}</div>}
          <div className="title">{item.product.title}</div> <div className="price">{(item.count * item.product.price).toFixed(2)}</div>
        </div>
      ))}
    </div>
  );
}
