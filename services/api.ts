import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_WP_API,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const consumerKey = process.env.NEXT_PUBLIC_WP_CONSUMER_KEY;
  const consumerSecret = process.env.NEXT_PUBLIC_WP_CONSUMER_SECRET;

  if (consumerKey && consumerSecret) {
    config.params = {
      ...config.params,
      consumer_key: consumerKey,
      consumer_secret: consumerSecret,
    };
  }

  return config;
});

export default api;
