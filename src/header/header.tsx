import "./header.css";
import { cartStore } from "./cart/cart";
import { useState, useSyncExternalStore } from "react";
import { siteTheme } from "./theme";
import { CartPopover } from "./cart/cart-popover";

export function Header() {
  const weather = useSyncExternalStore(siteTheme.subscribe, siteTheme.getIcon);
  return (
    <div className="header">
      <div className="container">
        <div className="logo">
          Anti<i className="fa-solid fa-x red"></i>press
        </div>
        <div className="separator"></div>
        <div className="pointer" onClick={siteTheme.change}>
          <i className={weather}></i>
        </div>
        <CartButton></CartButton>
      </div>
    </div>
  );
}

function CartButton() {
  const totalCount = useSyncExternalStore(cartStore.subscribe, cartStore.getCount);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="popover-container">
      <div className="cart pointer" onClick={() => setIsOpen((x) => !x)}>
        <i className="fa-solid fa-cart-shopping"></i> <span>{totalCount}</span>
      </div>
      {isOpen && totalCount !== 0 && <CartPopover></CartPopover>}
    </div>
  );
}
