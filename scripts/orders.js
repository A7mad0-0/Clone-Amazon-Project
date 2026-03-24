import { orders } from "../data/orders.js";
import { formatCurrency } from "./utils/money.js";
import { getProduct, loadProductsFetch } from "../data/products.js";
import { cart } from "../data/cart-class.js";
import { updateCartIcon } from "./utils/cartIcon.js";
import { searchURL } from "./utils/searchURL.js";

import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

let orderHTML = "";
//

async function renderOrder() {
  await loadProductsFetch();

  //update icon cart
  updateCartIcon();

  orders.forEach((order) => {
    const dateString = dayjs(order.orderTime).format("MMMM  D");

    orderHTML += `  
    <div class="order-container">

          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${dateString}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${formatCurrency(order.totalCostCents)}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>${order.id}</div>
            </div>
          </div>

          <div class="order-details-grid">
          
          ${renderOrderDetails(order)}
          </div>
        </div>`;
  });

  function renderOrderDetails(order) {
    let html = "";
    order.products.forEach((product) => {
      const matchingProduct = getProduct(product.productId);
      console.log(order);

      //get time
      let dateArrive = dayjs(product.estimatedDeliveryTime).format("MMMM D");

      html += `  <div class="product-image-container">
              <img src="${matchingProduct.image}"/>
            </div>

            <div class="product-details">
              <div class="product-name">
                ${matchingProduct.name}
              </div>
              <div class="product-delivery-date">Arriving on: ${dateArrive}</div>
              <div class="product-quantity">Quantity: ${product.quantity} </div>
              <button class="buy-again-button button-primary js-buy-again-button" data-product-id="${matchingProduct.id}">
                
                <img class="buy-again-icon" src="images/icons/buy-again.png" />
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html?orderId=${order.id}&productId=${product.productId}">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
          `;
    });

    return html;
  }

  document.querySelector(".js-orders-grid").innerHTML = orderHTML;

  updateCartIcon();

  const timeoutIdsObject = {};
  document.querySelectorAll(".js-buy-again-button").forEach((press) => {
    press.addEventListener("click", () => {
      const productId = press.dataset.productId;

      cart.addToCart(productId);
      updateCartIcon();

      press.innerHTML = "Added  ✅";

      const previousTimeOut = timeoutIdsObject[productId];
      if (previousTimeOut) {
        clearTimeout(previousTimeOut);
      }
      const timeOutId = setTimeout(() => {
        press.innerHTML = ` 
         <img class="buy-again-icon" src="images/icons/buy-again.png" />
                <span class="buy-again-message">Buy it again</span>
        `;
      }, 1000);
      timeoutIdsObject[productId] = timeOutId;
    });
  });
}
renderOrder();
searchURL();
