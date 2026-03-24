import { cart } from "../../data/cart-class.js";

/*
 addToCart,
  cart,
  loadFromStorage,
  removeFromCart,
  updateDeliveryOption,
*/

//here is a thing -> when you call something the file you import will run first

describe("test suite : addToCart", () => {
  //applying Hook
  beforeEach(() => {
    spyOn(localStorage, "setItem");
  });

  it(" It add existing product to the cart", () => {
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
          quantity: 1,
          deliveryOptionId: "1",
        },
      ]);
    });
    cart.loadFromStorage();
    cart.addToCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    //check how many time setItem was called in the code above and (but expected number -> if passed then has been called 1 times)

    expect(cart.cartItems[0].productId).toEqual(
      "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    );
    expect(cart.cartItems[0].quantity).toEqual(2);

    //here is how to check what is the values that setItem reserved from calling the function saveToStorage() from the function addToCart() after fulling the method
    expect(localStorage.setItem).toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify([
        {
          productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
          quantity: 2,
          deliveryOptionId: "1",
        },
      ]),
    );
  });

  it(" It adds a new product to the new cart", () => {
    // replaces with feck  version that do nothing
    // so when you call the addToCart the setItem inside the fun will do nothing
    // will not change the main project

    spyOn(localStorage, "getItem").and.callFake(() => {
      //forcing the object to do something else
      return JSON.stringify([]); //return empty array to localstorage
    });

    cart.loadFromStorage();

    cart.addToCart("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    //check how many time setItem was called in the code above and (but expected number -> if passed then has been called 1 times)

    expect(cart.cartItems[0].productId).toEqual(
      "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    );
    expect(cart.cartItems[0].quantity).toEqual(1);

    expect(localStorage.setItem).toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify([
        {
          productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
          quantity: 1,
          deliveryOptionId: "1",
        },
      ]),
    );
  });
});
describe("test suite : removeFromCart", () => {
  const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";

  beforeEach(() => {
    spyOn(localStorage, "setItem");
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliveryOptionId: "1",
        },
      ]);
    });
    cart.loadFromStorage();
  });

  it(" It remove product from a cart", () => {
    cart.removeFromCart(productId1);

    expect(cart.cartItems.length).toEqual(0);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify([]),
    );
  });

  it(" It remove a product not in cart", () => {
    cart.removeFromCart("Not-In-Cart");

    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith(
      "cart-oop",
      JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliveryOptionId: "1",
        },
      ]),
    );
  });
});

const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
const newDeliveryOptionId = 2;
describe("test suite : updateDeliveryOption", () => {
  beforeEach(() => {
    spyOn(localStorage, "setItem");

    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 1,
          deliveryOptionId: "1",
        },
      ]);
    });
    cart.loadFromStorage();
  });

  it(" It update the delivery option of a product in cart", () => {
    // updateDeliveryOption(productId1, newDeliveryOptionId);

    // expect(cart[0].deliveryOptionId).toEqual(2);
    //  expect(localStorage.setItem).toHaveBeenCalledTimes(1);

    cart.updateDeliveryOption("fake-call-to-check", "3");

    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].productId).toEqual(
      "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    );
    expect(cart.cartItems[0].quantity).toEqual(1);

    expect(cart.cartItems[0].deliveryOptionId).toEqual("1");
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });

  it("does nothing if the delivery option does not exist", () => {
    cart.updateDeliveryOption(
      "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      "does-not-exist",
    );
    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].productId).toEqual(
      "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    );
    expect(cart.cartItems[0].quantity).toEqual(1);
    expect(cart.cartItems[0].deliveryOptionId).toEqual("1");
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });
});
// You have to (Test each condition of an if-statement)
// Use the (Test Coverage) -> how much of the code been tested
// You must (Try to maximize test coverage)

// mocks -> let you replace a method with fake version (for avoiding - flaky test)
//moke -> spyOn
// -object- you want to moke
// &&
// -method- you want to moke
