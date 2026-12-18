// src/utils/formatCurrency.js
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount) {
  const num = Number(amount);
  if (Number.isNaN(num)) return '₹0';
  return inrFormatter.format(num);
}

export function formatINRRange(min, max) {
  if (!max || min === max) return formatINR(min);
  return `${formatINR(min)} – ${formatINR(max)}`;
}
