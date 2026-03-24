export const orders = JSON.parse(localStorage.getItem("orders")) || [];

export function addOrder(order) {
  //unshift add the order the front of array
  orders.unshift(order);
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem("orders", JSON.stringify(orders));
}

export function getOrder(productId) {
  let matchingOrder;
  orders.forEach((order) => {
    if (order.id === productId) {
      matchingOrder = order;
    }
  });

  return matchingOrder;
}
