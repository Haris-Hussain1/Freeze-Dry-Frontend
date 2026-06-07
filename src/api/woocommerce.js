const API_URL =
  "https://mediumblue-whale-186885.hostingersite.com/wp-json/wc/v3/products?consumer_key=ck_f7ac2cc3ba562fdc70ba8f2eec1e9f7eeba0492f&consumer_secret=cs_1599cfab1b1342f8c2c9ac31513353f01d3f9795";
const CATEGORY_API_URL =
  "https://mediumblue-whale-186885.hostingersite.com/wp-json/wc/v3/products/categories?consumer_key=ck_f7ac2cc3ba562fdc70ba8f2eec1e9f7eeba0492f&consumer_secret=cs_1599cfab1b1342f8c2c9ac31513353f01d3f9795";

let productsCache = null;
let categoriesCache = null;

function buildProductsUrl() {
  return API_URL;
}

export async function getProducts({ forceRefresh = false } = {}) {
  if (productsCache && !forceRefresh) {
    return productsCache;
  }

  const response = await fetch(buildProductsUrl(), {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Unable to load products. Status: ${response.status}`);
  }

  const products = await response.json();
  productsCache = Array.isArray(products) ? products : [];

  return productsCache;
}

export async function getCategories({ forceRefresh = false } = {}) {
  if (categoriesCache && !forceRefresh) {
    return categoriesCache;
  }

  const response = await fetch(CATEGORY_API_URL, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Unable to load categories. Status: ${response.status}`);
  }

  const categories = await response.json();
  categoriesCache = Array.isArray(categories) ? categories : [];

  return categoriesCache;
}
