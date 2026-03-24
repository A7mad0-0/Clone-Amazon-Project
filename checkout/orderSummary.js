import { cart } from "../data/cart-class.js";
import { getProduct } from ".././data/products.js";
import formatCurrency from "../scripts/utils/money.js";
import {
  deliveryOptions,
  getDeliveryOption,
  calculateDeliveryDate,
} from "../data/deliveryOptions.js";
import { renderCheckoutHeader } from "./checkoutHeader.js";

import { renderPaymentSummary } from "./paymentSummary.js";

//  removeFromCart, calculateCartQuantity,  updateQuantity, updateDeliveryOption,

export function renderOrderSummary() {
  let cartSummaryHTML = "";

  renderCheckoutHeader();

  cart.cartItems.forEach((cartItem) => {
    //to get only the product you add on cart
    const { productId } = cartItem; // const productId = cartItem.productId (if you forget dum fuck)🧠
    //to get the full information of the product if they match the id
    const matchingProduct = getProduct(productId);

    const deliveryOptionId = cartItem.deliveryOptionId;
    const deliveryOption = getDeliveryOption(deliveryOptionId);
    const dateString = calculateDeliveryDate(deliveryOption);

    cartSummaryHTML += `
      <div class="cart-item-container
      js-cart-item-container
      js-cart-item-container-${matchingProduct.id}">
        <div class="delivery-date">
        Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img
            class="product-image"
            src="${matchingProduct.image}"
          />

          <div class="cart-item-details">
            <div class="product-name js-product-name-${matchingProduct.id}">
              ${matchingProduct.name}
            </div>
            <div class="product-price js-product-price-${matchingProduct.id}">
            ${matchingProduct.getPrice()} </div>
            <div class="product-quantity 
                        js-product-quantity-${matchingProduct.id}">
              <span> Quantity:
              <span class="quantity-label js-quantity-label-${matchingProduct.id}">
              ${cartItem.quantity}
              </span> 
              </span>
              <span class="update-quantity-link  link-primary js-update-link" data-product-id="${matchingProduct.id}">
              Update
              </span>
              

              <input class="quantity-input js-quantity-input-${matchingProduct.id}">
              <span class="save-quantity-link link-primary js-save-link" 
              data-product-id="${matchingProduct.id}"
              >
              Save
              </span>

              <span class="delete-quantity-link link-primary js-delete-link js-delete-link-${matchingProduct.id}" data-product-id="${matchingProduct.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
          ${deliveryOptionsHTML(matchingProduct, cartItem)}
          </div>
        </div>
      </div>

    
    `;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = "";
    deliveryOptions.forEach((deliveryOption) => {
      const dateStrings = calculateDeliveryDate(deliveryOption);
      const priceString =
        deliveryOption.priceCents === 0
          ? "FREE"
          : `$${formatCurrency(deliveryOption.priceCents)} - `;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html += ` <div class="delivery-option js-delivery-option 
       js-delivery-option-${matchingProduct.id}-${deliveryOption.id}"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${deliveryOption.id}">
            <input 
              type="radio"
              ${isChecked ? "checked" : ""}
              class="delivery-option-input 
              js-delivery-option-input-${matchingProduct.id}-${deliveryOption.id}"
              name="delivery-option-${matchingProduct.id}"
            />
            <div>
              <div class="delivery-option-date">
              ${dateStrings}
              </div>
              <div class="delivery-option-price">
              ${priceString} Shipping

              </div>
            </div>
          </div>
        `;
    });

    return html;
  }

  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;

  //🆕 - i don't need it because i render the html now with renderCheckoutHeader();
  /*
  //fun to change the cartQuantity number on the header
  updateCartQuantity();
  function updateCartQuantity() {
    let checkoutItemQuantity = calculateCartQuantity();
    document.querySelector(".js-checkout-item-number").innerHTML =
      ` ${checkoutItemQuantity} items`;
  }
  */

  //when you click update
  document.querySelectorAll(".js-update-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`,
      );
      container.classList.add("is-editing-quantity"); // to do whatever you want in css
    });
  });

  //when you click save
  document.querySelectorAll(".js-save-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;

      const container = document.querySelector(
        `.js-cart-item-container-${productId}`,
      );

      //undo all the css styles you do on update link
      container.classList.remove("is-editing-quantity");

      //take what inside the new <input>
      const quantityInput = document.querySelector(
        `.js-quantity-input-${productId}`,
      );
      const newQuantity = Number(quantityInput.value);

      cart.updateQuantity(productId, newQuantity); // ⛔

      renderOrderSummary();
      renderPaymentSummary();
      /* const quantityLabel = document.querySelector(
        `.js-quantity-label-${productId}`,
      );
      quantityLabel.innerHTML = newQuantity;*/
    });
  });

  //when you click delete
  document.querySelectorAll(".js-delete-link").forEach((link) => {
    link.addEventListener("click", () => {
      const { productId } = link.dataset;

      cart.removeFromCart(productId);

      renderPaymentSummary();

      renderOrderSummary();

      //🆕👇
      //i don't need them any more because if i remove from cart and call the render function when i click
      //will regenerate the HTML again with the new cart
      /* 
      
        const container = document.querySelector(
          `.js-cart-item-container-${productId}`,
        );
        container.remove(); 
      */

      //each delete press will update the checkout number
    });
  });

  //when you click any radio check
  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId } = element.dataset;
      const { deliveryOptionId } = element.dataset;

      cart.updateDeliveryOption(productId, deliveryOptionId);

      // calling the big function so everTime you click radio all the cart will regenerate
      //(recursion)

      renderOrderSummary();
      renderPaymentSummary();
    });
  });
}

// update the data
// Regenerate all the HTML
// this called (MVC -> model view controller) it's  a loop
