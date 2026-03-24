import { renderCheckoutHeader } from "../checkout/checkoutHeader.js";
import { renderOrderSummary } from "../checkout/orderSummary.js";
import { renderPaymentSummary } from "../checkout/paymentSummary.js";

import { loadProducts, loadProductsFetch } from "../data/products.js";
//import "../data/cart-class.js"; // to run the code without import anything
//import "../data/backend-practice.js";

// Async await is a shortcut for Promises->(wraps the function in promise)
async function loadPage() {
  // try (will do what inside it normal but if there is error inside it will go to catch)
  // you can use it with normal code && if there is an error inside it it will skip to catch
  try {
    // throw 'error1'; // manually error to try and will go immediately to catch
    const justCase = await loadProductsFetch();
  } catch (error) {
    console.log("Unexpected error. Please try again later");
  }

  // await lets you use asynchronous code normal rather than .then()
  // will wait to the loadProductsFetch to finish and do the next line

  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();

  // return "value2"; // will convert to resolve('value2')
}
loadPage().then((value2) => {
  console.log("next step");
  console.log(value2);
});

/*
this code only for explaining reject in promises
reject like (throw) but it's error in future (after function happened or something happened)
const value = await new Promise((resolve) , reject)=>{
  loadCart(()=>{
    reject('error3');
    resolve('value3');
    });
});
*/

/*
Promise.all([loadProductsFetch()]).then((values) => {
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
});
*/

/*
//Promise.all() load or run multi promises -- array of promises
// can use inside it await
Promise.all([
  new Promise((resolve) => {
    loadProducts(() => {
      resolve('valueInArrayGive#1');
    });
  }),

  new Promise((resolve) => {
    loadCart(() => {
      resolve('valueInArrayGive#2');
    });
  }),

  //add next step after the both of the promises run or load
]).then((valueInArrayTake) => {
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();

  console.log(valueInArrayTake);
});
*/

/*

//Promise is built in class take function inside
// the function run immediately &&
new Promise((resolve) => {
  // Promise is the multitasks fucker

  loadProducts(() => {
    resolve("valueGive");
    //resolve works like done() in jasmine go to next step after the loadProduct finish

    // i mean when loadProducts finish taking the product from backend he wil call the function resolve() that make him go to the next step which is then() and then() is another function to render the pages
    // why all that -> to avoid nesting ( code inside code )
  });
}).then((valueTeak) => {
  // then gives the fucker the next step
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();

  console.log(valueTeak);
});

*/

//Callback a function without name
//  passing it to the fun in products

// loadProducts(() => {});

//Important (the beast way to use promise)
/*
new Promise((resolve) => {
  loadProducts(() => {
    resolve();
  });
}).then(()=>{
  return new Promise((resolve)=>{
    loadCart(()=>{
      resolve();
    })
  })
}).then(()=>{
  renderCheckoutHeader();
  renderOrderSummary();
  renderPaymentSummary();
})

1.loadProducts 
finish? -> resolve(); -> then
2.loadCart
finish? -> resolve(); -> then
3.render all the function

this way will avoid the nesting 
*/ // then then then
