import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    nameEn: "Jumi Strawberry",
    nameAr: "جومي فراولة",
    price: 10,
    image: "/products/strawberry.jpg",
    category: "cool-dry-candy",
  },

  {
    id: 2,
    nameEn: "Freeze-Dried Cola",
    nameAr: "كولا مجففة بالتجميد",
    price: 8,
    image: "/products/cola.jpg",
    category: "cool-dry-candy",
  },

  {
    id: 3,
    nameEn: "Freeze-Dried Figs",
    nameAr: "تين مجفف بالتجميد",
    price: 13,
    image: "/products/figs.jpg",
    category: "freeze-dried-fruits",
  },

  {
    id: 4,
    nameEn: "Luxury Gift Box",
    nameAr: "صندوق هدايا فاخر",
    price: 150,
    image: "/products/gift-box.jpg",
    category: "gifts",
  },

  {
    id: 5,
    nameEn: "Chocolate Strawberries",
    nameAr: "فراولة بالشوكولاتة",
    price: 45,
    image: "/products/chocolate-strawberry.jpg",
    category: "dried-chocolate",
  }
];