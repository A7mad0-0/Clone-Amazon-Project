export function formatCurrency(priceCents) {
  return (Math.round(Math.abs(priceCents)) / 100).toFixed(2);
}

// a way to make you import the syntax without {} + you only have one (1)
export default formatCurrency;
