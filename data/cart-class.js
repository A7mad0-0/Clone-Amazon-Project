import { validDeliveryOption } from "./deliveryOptions.js";

// class => object generator
export class Cart {
  cartItems;

  // # -> a way to make things private
  localStorageKey;

  //constructor lets us put setups codes inside the class + it's method
  constructor(localStorageKey) {
    // this is called setups codes 👇 ( every thing under here )
    this.localStorageKey = localStorageKey;
    // you need this function to run before the main one
    this.loadFromStorage();
  }
  // function to but items to local storage
  loadFromStorage() {
    // after moke localStorage -> you want to reload the cart ( by rerun this function)

    // this will give the outer obj which is (cart)
    // the use if this - even if you change the outer obj name you still
    // make things work
    this.cartItems = JSON.parse(localStorage.getItem(this.localStorageKey));

    if (!this.cartItems) {
      this.cartItems = [
        {
          productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
          quantity: 2,
          deliveryOptionId: "1",
        },

        {
          productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
          quantity: 1,
          deliveryOptionId: "2",
        },
      ];
    }
  }

  //saving the cart (main cart ) into local storage
  saveToStorage() {
    localStorage.setItem(this.localStorageKey, JSON.stringify(this.cartItems));
  }

  //fun -> to add items to cart
  addToCart(productId) {
    let matchingItem;
    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem; // make the matchingItem reference to cartItem
      }
    });

    //to take how much number of item that pushed to cart
    const quantitySelector = document.querySelector(
      `.js-quantity-selector-${productId}`,
    );

    //is statement for the test cart
    if (quantitySelector === null) {
      if (matchingItem) {
        matchingItem.quantity += 1;
      } else {
        this.cartItems.push({
          productId,
          quantity: 1,
          deliveryOptionId: "1",
        });
      }
    }
    // the main code
    else {
      const quantityNumber = Number(quantitySelector.value);

      //pushing items to cart (only the array cart)
      if (matchingItem) {
        matchingItem.quantity += quantityNumber || 1;
      } else {
        this.cartItems.push({
          productId,
          quantity: quantityNumber,
          deliveryOptionId: "1",
        });
      }
    }

    this.saveToStorage();
  }

  //function to compare if the item on the First cart !== productId - if don't add to new
  removeFromCart(productId) {
    const newCart = [];

    this.cartItems.forEach((cartItem) => {
      if (cartItem.productId !== productId) {
        newCart.push(cartItem);
      }
    });

    //copying the reference if you remember
    this.cartItems = newCart;

    this.saveToStorage();
  }

  //function to update quantity after you press the save link
  updateQuantity(productId, newQuantity) {
    let matchingItem;
    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }

      // 👇⛔
      // here if  truthy = that means you can change the newQuantity
      //  because it check if they have the same id (change only then ones have same id)
      if (matchingItem) {
        matchingItem.quantity = newQuantity;
      }
    });
    this.saveToStorage();
  }

  //function to calculate all the quantity and but them in (checkout or cart icon)
  calculateCartQuantity() {
    let productQuantity = 0;
    this.cartItems.forEach((cartQuantity) => {
      productQuantity += cartQuantity.quantity;
    });

    return productQuantity;
  }

  //same function but for the delivery items
  updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem;
    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem; // make the matchingItem reference to cartItem
      }
    });
    if (!matchingItem) {
      return;
    }

    if (!validDeliveryOption(deliveryOptionId)) {
      return;
    }

    matchingItem.deliveryOptionId = deliveryOptionId;

    this.saveToStorage();
  }

  clearCart() {
    this.cartItems = [];
    this.saveToStorage();
  }
}

//add new cart // or create new ones
export const cart = new Cart("cart-oop"); // put parameter into constructor

//const businessCart = new Cart("cart-business");

/*

console.log(cart);
console.log(businessCart);

//check if (businessCart was generated from Cart class)
console.log(businessCart instanceof Cart);
console.log(cart instanceof Cart);

*/
