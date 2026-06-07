import api from "./api";

export type WooProduct = {
  id: number;
  name: string;
  slug?: string;
  price: string;
  regular_price?: string;
  sale_price?: string;
  images?: Array<{ src: string; alt?: string }>;
  categories?: Array<{ id: number; name: string; slug: string }>;
};

export const getProducts = async (params?: Record<string, string | number>) => {
  const res = await api.get<WooProduct[]>("/products", { params });
  return res.data;
};
