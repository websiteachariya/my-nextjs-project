'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../lib/utils';

/**
 * Dedicated Wishlist collection page.
 */
export default function WishlistPage() {
  const { wishlist, removeFromWishlist, isMounted } = useWishlist();
  const { addToCart } = useCart();

  if (!isMounted) {
    return (
      <div className="text-center" style={{ padding: '8rem 0', fontWeight: '600', color: 'var(--text-muted)' }}>
        Loading your wishlist...
      </div>
    );
  }

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  if (wishlist.length === 0) {
    return (
      <div className="empty-state" style={{ padding: '8rem 1.5rem' }}>
        <Heart size={64} className="empty-state-icon" />
        <h2 className="empty-state-title">Your Wishlist is Empty</h2>
        <p className="empty-state-text">
          You haven&apos;t bookmarked any items yet. Explore our products and tap the heart icon to save products here!
        </p>
        <Link href="/products" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div className="wishlist-header">
        <div className="wishlist-title-wrapper">
          <h1 className="wishlist-title">My Wishlist</h1>
          <span className="wishlist-count-badge">{wishlist.length} Items</span>
        </div>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          Your bookmarked essentials. Move them to your cart or delete them anytime.
        </p>
      </div>

      <div className="products-grid">
        {wishlist.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-card-image-wrapper">
              <img
                src={product.image}
                alt={product.name}
                className="product-card-image"
              />
              <button
                type="button"
                onClick={() => removeFromWishlist(product.id)}
                className="wishlist-toggle-btn active"
                title="Remove from Wishlist"
              >
                <Trash2 size={16} />
              </button>
              <span className="product-card-badge">{product.category}</span>
            </div>
            
            <div className="product-card-content">
              <span className="product-card-category">{product.category}</span>
              <h3 className="product-card-title">
                <Link href={`/products/${product.id}`}>{product.name}</Link>
              </h3>
              
              <div className="product-card-footer" style={{ border: 'none', padding: '0', marginBottom: '1rem' }}>
                <span className="product-card-price">{formatPrice(product.price)}</span>
              </div>

              <div className="wishlist-card-actions">
                <button
                  type="button"
                  onClick={() => handleMoveToCart(product)}
                  className="btn btn-primary"
                  style={{ display: 'flex', gap: '0.5rem', width: '100%', padding: '0.65rem 1rem' }}
                >
                  <ShoppingCart size={14} />
                  <span>Move to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={() => removeFromWishlist(product.id)}
                  className="btn btn-outline"
                  style={{ width: '100%', padding: '0.65rem 1rem' }}
                >
                  Remove Item
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
