export const products = [...Array(10)].map((_, i) => ({
  id: i + 1,
  title: `Product ${i + 1}`,
  price: (100 + i * 20).toFixed(2),
  description: `This is product ${i + 1}`,
  image: `https://via.placeholder.com/200?text=P${i + 1}`,
  views: 0,
  addedToCart: 0,
}));
