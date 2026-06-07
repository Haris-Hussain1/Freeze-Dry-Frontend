export type UiLang = "en" | "ar";

export const labels = {
  en: {
    home: "Home",
    catalog: "Catalog",
    aboutUs: "About Us",
    orderNow: "Order Now",
    addToCart: "Add To Cart",
    productDetails: "Product Details",
    quantity: "Quantity",
    price: "Price",
    cart: "Cart",
    total: "Total",
    checkout: "Checkout",
  },
  ar: {
    home: "الرئيسية",
    catalog: "الكتالوج",
    aboutUs: "من نحن",
    orderNow: "اطلب الآن",
    addToCart: "أضف إلى السلة",
    productDetails: "تفاصيل المنتج",
    quantity: "الكمية",
    price: "السعر",
    cart: "السلة",
    total: "الإجمالي",
    checkout: "إتمام الطلب",
  },
} as const;
