import api from "./api";
import type { CartItem } from "@/store/cartStore";

export type BillingDetails = {
  fullName: string;
  city: string;
  phone: string;
  address: string;
  email?: string;
  notes?: string;
};

export type WooCommerceOrderPayload = {
  payment_method: string;
  payment_method_title: string;
  set_paid: boolean;
  billing: {
    first_name: string;
    last_name: string;
    address_1: string;
    city: string;
    phone: string;
    email: string;
  };
  shipping: {
    first_name: string;
    last_name: string;
    address_1: string;
    city: string;
  };
  line_items: Array<{
    product_id: number;
    quantity: number;
  }>;
  customer_note?: string;
};

const splitName = (fullName: string) => {
  const [firstName, ...lastName] = fullName.trim().split(/\s+/);

  return {
    firstName: firstName || fullName,
    lastName: lastName.join(" "),
  };
};

export const buildOrderPayload = (
  billingDetails: BillingDetails,
  items: CartItem[]
): WooCommerceOrderPayload => {
  const { firstName, lastName } = splitName(billingDetails.fullName);

  return {
    payment_method: "cod",
    payment_method_title: "Cash on delivery",
    set_paid: false,
    billing: {
      first_name: firstName,
      last_name: lastName,
      address_1: billingDetails.address,
      city: billingDetails.city,
      phone: billingDetails.phone,
      email: billingDetails.email || "customer@example.com",
    },
    shipping: {
      first_name: firstName,
      last_name: lastName,
      address_1: billingDetails.address,
      city: billingDetails.city,
    },
    line_items: items.map((item) => ({
      product_id: item.id,
      quantity: item.quantity,
    })),
    customer_note: billingDetails.notes,
  };
};

export const createOrder = async (
  billingDetails: BillingDetails,
  items: CartItem[]
) => {
  const payload = buildOrderPayload(billingDetails, items);
  const res = await api.post("/orders", payload);
  return res.data;
};
