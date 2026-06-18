'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Heart, Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

/**
 * Sticky Navbar header component with badges and mobile overlay menus
 */
export default function Navbar() {
  const pathname = usePathname();
  const { getCartCount, setIsCartOpen, isMounted: isCartMounted } = useCart();
  const { wishlist, isMounted: isWishlistMounted } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync count on hydration to avoid SSR errors
  const cartCount = isCartMounted ? getCartCount() : 0;
  const wishlistCount = isWishlistMounted ? wishlist.length : 0;

  const isActive = (path) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <header className="header-wrapper">
      <nav className="navbar" aria-label="Main Navigation">
        {/* Mobile Hamburger toggle */}
        <button
          type="button"
          className="hamburger"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        {/* Brand Logo */}
        <Link href="/" className="nav-brand">
          <ShoppingCart size={24} style={{ color: 'var(--primary)' }} />
          <span>ShopSphere</span>
        </Link>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li>
            <Link href="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/products" className={`nav-link ${pathname.startsWith('/products') ? 'active' : ''}`}>
              Products
            </Link>
          </li>
          <li>
            <Link href="/wishlist" className={`nav-link ${pathname === '/wishlist' ? 'active' : ''}`}>
              Wishlist
            </Link>
          </li>
        </ul>

        {/* Action icons */}
        <div className="nav-actions">
          <Link href="/wishlist" className="icon-btn" aria-label="View Wishlist">
            <Heart size={18} />
            {wishlistCount > 0 && <span className="icon-badge">{wishlistCount}</span>}
          </Link>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Cart Drawer"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div
        className={`mobile-overlay ${mobileMenuOpen ? 'show' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Drawer */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-header">
          <Link href="/" className="nav-brand" onClick={() => setMobileMenuOpen(false)}>
            <ShoppingCart size={20} style={{ color: 'var(--primary)' }} />
            <span>ShopSphere</span>
          </Link>
          <button
            type="button"
            className="cart-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <ul className="mobile-nav-links">
          <li>
            <Link
              href="/"
              className={`mobile-nav-link ${pathname === '/' ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/products"
              className={`mobile-nav-link ${pathname.startsWith('/products') ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              href="/wishlist"
              className={`mobile-nav-link ${pathname === '/wishlist' ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Wishlist
            </Link>
          </li>
          <li>
            <Link
              href="/cart"
              className={`mobile-nav-link ${pathname === '/cart' ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              Full Cart Details
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
