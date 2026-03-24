import { getProduct } from "../data/products.js";
import { getOrder } from "../data/orders.js";
import { loadProductsFetch } from "../data/products.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { updateCartIcon } from "./utils/cartIcon.js";
import { searchURL } from "./utils/searchURL.js";
async function renderTracking() {
  await loadProductsFetch();

  const url = new URL(window.location.href);
  //const matchingOrder = getOrder();

  const orderId = url.searchParams.get("orderId");
  const productId = url.searchParams.get("productId");

  const matchingOrder = getOrder(orderId);
  const matchingProduct = getProduct(productId);

  const arrivingDate = dayjs(
    matchingOrder.products[0].estimatedDeliveryTime,
  ).format("dddd MMMM D");

  //console.log(url.searchParams.get("orderId"));
  //url.searchParams.get("productId")

  let productInfo;
  matchingOrder.products.forEach((product) => {
    if (product.productId === productId) {
      productInfo = product;
    }
    console.log(productInfo);
  });

  const today = dayjs();
  const orderTime = dayjs(matchingOrder.orderTime);
  const deliveryTime = dayjs(productInfo.estimatedDeliveryTime);

  const barTime = ((today - orderTime) / (deliveryTime - orderTime)) * 100;

  let html = `
  <a class="back-to-orders-link link-primary" href="orders.html">
          View all orders
        </a>

        <div class="delivery-date">Arriving on ${arrivingDate}</div>

        <div class="product-info">
          ${matchingProduct.name}
        </div>

        <div class="product-info">Quantity: ${productInfo.quantity}</div>

        <img
          class="product-image"
          src="${matchingProduct.image}"
        />

        <div class="progress-labels-container">
          <div class="progress-label  ${
            barTime < 50 ? "current-status" : ""
          }">Preparing</div>

          <div class="progress-label ${
            barTime >= 50 && barTime < 100 ? "current-status" : ""
          }">Shipped</div>

          <div class="progress-label ${barTime >= 100 ? "current-status" : ""}">Delivered</div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar"  style="width: ${barTime}%;"></div>
        </div>
      </div>
  `;
  document.querySelector(".js-tracking-order").innerHTML = html;
  updateCartIcon();
}
renderTracking();
searchURL();
