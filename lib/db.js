import { products as initialProducts } from './products';

// Maintain a persistent store for products and orders across Next.js dev server hot-reloads
if (!global.simulatedDatabase) {
  global.simulatedDatabase = {
    products: JSON.parse(JSON.stringify(initialProducts)),
    orders: []
  };
}

export const db = global.simulatedDatabase;
