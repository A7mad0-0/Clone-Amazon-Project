import { cart } from "../data/cart-class.js";
import { getProduct } from "../data/products.js";
import { getDeliveryOption } from "../data/deliveryOptions.js";
import formatCurrency from "../scripts/utils/money.js";
import { addOrder } from "../data/orders.js";

export function renderPaymentSummary() {
  let productPriceCents = 0;
  let shippingPriceCents = 0;
  let itemQuantityNumber = 0;
  cart.cartItems.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    //calculate all the items in order summary
    productPriceCents += product.priceCents * cartItem.quantity;
    itemQuantityNumber += cartItem.quantity;
    //

    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    shippingPriceCents += deliveryOption.priceCents * cartItem.quantity;
  });

  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
  const taxCents = totalBeforeTaxCents * 0.1;
  const totalCents = totalBeforeTaxCents + taxCents;

  const paymentSummaryHTML = `
     
      <div class="payment-summary-title">Order Summary</div>

      <div class="payment-summary-row">
        <div >Items (${itemQuantityNumber}):</div>
        <div class="payment-summary-money">
         $${formatCurrency(productPriceCents)}
        </div>
      </div>

      <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money js-shipping-price">
         $${formatCurrency(shippingPriceCents)}
        </div>
      </div>

      <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">
        $${formatCurrency(totalBeforeTaxCents)}
        </div>
      </div>

      <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">
        ${formatCurrency(taxCents)}
        </div>
      </div>

      <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money js-total-price">$${formatCurrency(totalCents)}</div>
      </div>

      <button class="place-order-button button-primary js-place-order">
        Place your order
      </button>
  `;

  document.querySelector(".js-payment-summary").innerHTML = paymentSummaryHTML;

  // all this will take the cart and convert it into order object by backend

  document
    .querySelector(".js-place-order")
    .addEventListener("click", async () => {
      if (cart.cartItems.length === 0) {
        alert("there is no items in your cart");
        return;
      }
      try {
        //this is how you send request to give data by POST to backend
        const response = await fetch("https://supersimplebackend.dev/orders", {
          method: "POST", //what you want to do
          headers: {
            // more information to backend about the data you want to send->your request
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            //actual data you want to send to backend
            cart: cart,
          }),
        });

        const order = await response.json(); // because response.json is Promise you wait until the data you request for from promise fetch to come and then go to next step

        addOrder(order);
        // clear the cart after ordering
        cart.clearCart();
      } catch (error) {
        console.log("Unexpected error. Try again later");
      }

      //window is object by js (to control the URL of browser)
      window.location.href = "orders.html";
    });
}
