const prices = new Map([
  ["🍅", 1],
  ["🐷", 2],
  ["🌶", 2],
  ["🍄", 5],
  ["🧀", 5],
  ["🐑", 2],
  ["🌵", 10],
]);

export default prices;

export function computePrice(ingredients, pricesMap) {
  let total = 0;

  for (const ing of ingredients) {
    const price = pricesMap.get(ing);
    if (price) {
      total += price;
    }
  }
  return total;
}