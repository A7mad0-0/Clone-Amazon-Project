import { renderOrderSummary } from "../../checkout/orderSummary.js";
import { cart } from "../../data/cart-class.js";
import { renderCheckoutHeader } from "../../checkout/checkoutHeader.js";
import { renderPaymentSummary } from "../../checkout/paymentSummary.js";
import { loadProducts, loadProductsFetch } from "../../data/products.js";

describe(" Test suite: renderOrderSummary", () => {
  // Hook (beforeEach hook , afterEach , beforeAll , afterAll)
  // will run the function indie it before each of our test -> it()

  const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
  const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

  //Hooking by (beforeEach)
  // this code will run two times
  // ( run first then run it() , run seconde then run it())
  // and the beforeEach don't save and changes done in it()

  // beforeAll using async and await
  beforeAll(async () => {
    await loadProductsFetch();
  });

  /*
  //beforeAll - > run fun before any test
  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done(); //let you control when to got to next step
    });
  });
  */
  beforeEach(() => {
    spyOn(localStorage, "setItem");

    document.querySelector(".js-test-container").innerHTML = `
     <div class="js-checkout-header-middle-section"></div>
     <div class="js-order-summary"></div>
     <div class="js-payment-summary"></div>
    `;

    //moke the getItem to return these two items
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliveryOptionId: "1",
        },

        {
          productId: productId2,
          quantity: 1,
          deliveryOptionId: "2",
        },
      ]);
    });
    cart.loadFromStorage();
    renderOrderSummary();
    renderCheckoutHeader();
    renderPaymentSummary();
  });

  //after each it() i will clean the HTML i add from body
  afterEach(() => {
    document.querySelector(".js-test-container").innerHTML = `

    `;
  });

  it(" It displays the cart", () => {
    //just for checking if these function works and if they add the two product to the cart
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      2,
    );
    expect(
      document.querySelector(`.js-product-quantity-${productId1}`).innerText,
    ).toContain("Quantity: 2"); //works like if "Quantity: 2" somewhere in the text the the test will pass
    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText,
    ).toContain("Quantity: 1"); //works like if "Quantity: 2" somewhere in the text the the test will pass

    expect(
      document.querySelector(`.js-product-name-${productId1}`).innerText,
    ).toContain("Black and Gray Athletic Cotton Socks - 6 Pairs");

    expect(
      document.querySelector(`.js-product-name-${productId2}`).innerText,
    ).toContain("Intermediate Size Basketball");

    expect(
      document.querySelector(`.js-product-price-${productId1}`).innerText,
    ).toContain("$10.90");

    expect(
      document.querySelector(`.js-product-price-${productId2}`).innerText,
    ).toContain("$20.95");
  });

  it(" It removes a product ", () => {
    //check if the delete button works
    document.querySelector(`.js-delete-link-${productId1}`).click();
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      1,
    );

    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`),
    ).toEqual(null);

    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`),
    ).not.toEqual(null);

    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].productId).toEqual(productId2);

    expect(
      document.querySelector(`.js-product-name-${productId2}`).innerText,
    ).toContain("Intermediate Size Basketball");

    expect(
      document.querySelector(`.js-product-price-${productId2}`).innerText,
    ).toContain("$20.95");

    //removing the cart items
    document.querySelector(`.js-delete-link-${productId2}`).click();

    //check when we call the setItem
    expect(localStorage.setItem).toHaveBeenCalledWith("cart-oop", "[]");
  });

  it(" It updating the delivery option", () => {
    document.querySelector(`.js-delivery-option-${productId1}-3`).click();

    expect(
      document.querySelector(`.js-delivery-option-input-${productId1}-3`)
        .checked,
    ).toEqual(true);

    expect(cart.cartItems.length).toEqual(2);
    expect(cart.cartItems[0].productId).toEqual(productId1);
    expect(cart.cartItems[0].deliveryOptionId).toEqual("3");

    expect(document.querySelector(".js-shipping-price").innerText).toEqual(
      "$24.97",
    );

    expect(document.querySelector(".js-total-price").innerText).toEqual(
      "$74.49",
    );
  });
});
