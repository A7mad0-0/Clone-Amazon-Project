import { cart } from "../../data/cart-class.js";
export function updateCartIcon() {
  let cartIconQuantity = cart.calculateCartQuantity();
  document.querySelector(".js-cart-icon-quantity").innerHTML = cartIconQuantity;
}
