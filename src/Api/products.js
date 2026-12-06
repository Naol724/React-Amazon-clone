import axios from "axios";

const DUMMY_URL = "https://dummyjson.com";

export function mapDummyProduct(product) {
  if (!product) return null;

  return {
    id: product.id,
    title: product.title,
    price: product.price,
    description: product.description,
    category: product.category,
    image: product.thumbnail || product.images?.[0] || "",
    rating: {
      rate: Number(product.rating) || 0,
      count: product.stock || product.reviews?.length || 0,
    },
    brand: product.brand,
    discountPercentage: product.discountPercentage,
  };
}

export async function fetchAllProducts(limit = 48) {
  const { data } = await axios.get(`${DUMMY_URL}/products`, {
    params: { limit },
  });
  return (data.products || []).map(mapDummyProduct);
}

export async function fetchProductById(id) {
  const { data } = await axios.get(`${DUMMY_URL}/products/${id}`);
  return mapDummyProduct(data);
}

export async function fetchProductsByCategory(category) {
  const { data } = await axios.get(
    `${DUMMY_URL}/products/category/${encodeURIComponent(category)}`
  );
  return (data.products || []).map(mapDummyProduct);
}

export async function searchProducts(query) {
  const { data } = await axios.get(`${DUMMY_URL}/products/search`, {
    params: { q: query },
  });
  return (data.products || []).map(mapDummyProduct);
}
