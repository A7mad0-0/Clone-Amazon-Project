import { cart } from "../data/cart-class.js";

export function renderCheckoutHeader() {
  let cartItemsNumber = 0;

  cart.cartItems.forEach((cartItem) => {
    cartItemsNumber += cartItem.quantity;
  });

  const checkoutItemsNumber = `
     Checkout (<a
            class="return-to-home-link js-checkout-item-number"
            href="amazon.html"
            >${cartItemsNumber} items</a
          >)
  `;
  document.querySelector(".js-checkout-header-middle-section").innerHTML =
    checkoutItemsNumber;
}
