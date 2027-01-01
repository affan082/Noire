export const formatCurrency = (amount: number, currency = 'PKR'): string => {
  const rounded = Math.round(amount);
  const formatted = rounded.toLocaleString('en-PK');
  if (currency === 'PKR') {
    return `Rs. ${formatted}`;
  }
  return `${currency} ${formatted}`;
};
