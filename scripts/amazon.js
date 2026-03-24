//array for objects

import { cart } from "../data/cart-class.js";
import { loadProducts, products } from "../data/products.js";
import { updateCartIcon } from "./utils/cartIcon.js";
import { searchURL } from "./utils/searchURL.js";

/*
import {...} as ... from 

->another way to import item form another file but but them all in value as object
->then you can access each import as method (like obj)
import * as cartModule from 'location';

cartModule.cart
cartModule.addToCart('id');
*/

// a way to call all the code after load the message from backend
// by butting all the code in function
// and only call it after the message been loaded
loadProducts(renderProductsGrid);

export function renderProductsGrid() {
  let productsHTML = "";

  searchURL();
  const url = new URL(window.location.href);
  const search = url.searchParams.get("search");

  let filteredProducts = products;

  if (search) {
    const lowerCase = search.toLowerCase();
    filteredProducts = products.filter((product) => {
      let containKeyword = false;

      product.keywords.forEach((keyword) => {
        if (keyword.toLowerCase().includes(lowerCase.toLowerCase())) {
          containKeyword = true;
        }
      });
      return containKeyword || product.name.toLowerCase().includes(lowerCase);
    });
  }

  filteredProducts.forEach((product) => {
    productsHTML += `
   <div class="product-container">
          <div class="product-image-container">
            <img
              class="product-image"
              src="${product.image}"
            />
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img
              class="product-rating-stars"
              src="${product.getStartsUrl()}"
            />
            <div class="product-rating-count link-primary">
            ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
          ${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <!-- Polymorphism => when using method without knowing the class -->
          ${product.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart js-product-added-${product.id}">
            <img src="images/icons/checkmark.png" />
            Added
          </div>

          <button 
          class="add-to-cart-button button-primary js-add-to-cart"
          data-product-id="${product.id}">
          
          Add to Cart</button>
        </div>
  `;
  });

  document.querySelector(".js-products-gird").innerHTML = productsHTML;

  // give the cart quantity when load the page by using the function calculateCartQuantity();
  updateCartIcon();

  // object for each message item timeout to remove it later
  const timeoutIdsObject = {};

  //fun -> adding the chick mark -- ✅ added
  function addChickMark(productId, timeoutIdsObject) {
    //
    //(classList.add) give element a class
    const addedElement = document.querySelector(
      `.js-product-added-${productId}`,
    );
    addedElement.classList.add("added-cart-checked");

    //this code has to have another exercises you do
    const previousTimeoutId = timeoutIdsObject[productId];

    if (previousTimeoutId) {
      clearTimeout(previousTimeoutId);
    }
    const timeoutId = setTimeout(() => {
      addedElement.classList.remove("added-cart-checked");
    }, 1500);

    timeoutIdsObject[productId] = timeoutId;
  }

  document.querySelectorAll(".js-add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      //dataset -- gives you all the data attributes that attached to the button (product-name)
      //works like (object)
      //you have to enter for product-name to (productName)
      const { productId } = button.dataset;
      // you can use (const productId = button.dataset.productId)

      cart.addToCart(productId);

      addChickMark(productId, timeoutIdsObject);

      updateCartIcon();
    });
  });
}
