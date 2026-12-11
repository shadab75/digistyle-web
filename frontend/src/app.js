// Storefront entry point.
export function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
// Frontend update
// Release candidate test
