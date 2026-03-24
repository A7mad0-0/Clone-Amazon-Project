//importing (ESM Module)  external libraries form internet by using URL
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

export const deliveryOptions = [
  {
    id: "1",
    deliveryDays: 7,
    priceCents: 0,
  },
  {
    id: "2",
    deliveryDays: 3,
    priceCents: 499,
  },
  {
    id: "3",
    deliveryDays: 1,
    priceCents: 999,
  },
];

//function to check what is today
export function getDeliveryOption(deliveryOptionId) {
  let deliveryOption;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      deliveryOption = option;
    }
  });
  return deliveryOption || deliveryOptions[0];
}

// functions -> send the date of each order in radio check && skip the two days(Friday & Saturday)
function isWeekend(date) {
  const weekend = date.format("dddd");
  return weekend === "Friday" || weekend === "Saturday";
}
export function calculateDeliveryDate(deliveryOption) {
  let today = dayjs();
  let remainingDays = deliveryOption.deliveryDays; // = 1

  while (remainingDays > 0) {
    today = today.add(1, "days");

    if (!isWeekend(today)) {
      // the if will do every time unless the date is friday or saturday
      remainingDays--;
    }
  }
  let dateString = today.format("dddd,MMMM D");
  return dateString;
}

export function validDeliveryOption(deliveryOptionId) {
  let found = false;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      found = true;
    }
  });

  return found;
}
