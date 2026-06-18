import '../css/global.css';
import '../css/navbar.css';
import '../css/product.css';
import '../css/cart.css';
import '../css/wishlist.css';
import '../css/checkout.css';

import { CartProvider } from '../context/CartContext';
import { WishlistProvider } from '../context/WishlistContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CartSidebar from '../components/CartSidebar';

export const metadata = {
  title: "ShopSphere | Premium E-Commerce Experience",
  description: "Browse and shop high-quality electronics, apparel, and home essentials with fast checkout.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <WishlistProvider>
            <Header />
            <CartSidebar />
            <main>
              {children}
            </main>
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
