import axios from "axios";

const API_URL =
  "/api/products";
const CATEGORY_API_URL =
  "/api/products/categories";

let productsCache = null;
let categoriesCache = null;

function buildProductsUrl() {
  return API_URL;
}

export async function getProducts({ forceRefresh = false } = {}) {
  if (productsCache && !forceRefresh) {
    return productsCache;
  }

  const response = await axios.get(buildProductsUrl(), {
    headers: {
      Accept: "application/json",
    },
    validateStatus: () => true,
  });

  if (response.status < 200 || response.status >= 300) {
    throw new Error(`Unable to load products. Status: ${response.status}`);
  }

  const products = response.data;
  productsCache = Array.isArray(products) ? products : [];

  return productsCache;
}

export async function getCategories({ forceRefresh = false } = {}) {
  if (categoriesCache && !forceRefresh) {
    return categoriesCache;
  }

  const response = await axios.get(CATEGORY_API_URL, {
    headers: {
      Accept: "application/json",
    },
    validateStatus: () => true,
  });

  if (response.status < 200 || response.status >= 300) {
    throw new Error(`Unable to load categories. Status: ${response.status}`);
  }

  const categories = response.data;
  categoriesCache = Array.isArray(categories) ? categories : [];

  return categoriesCache;
}
