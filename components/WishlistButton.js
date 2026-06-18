'use client';

import React from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

/**
 * Toggle Wishlist button component.
 * @param {object} props
 * @param {object} props.product - The product object
 * @param {string} [props.className] - Optional custom styles
 */
export default function WishlistButton({ product, className = '' }) {
  const { isInWishlist, addToWishlist, removeFromWishlist, isMounted } = useWishlist();

  // Handle SSR hydration fallback
  if (!isMounted) {
    return (
      <button className={`wishlist-toggle-btn ${className}`} aria-label="Loading wishlist state">
        <Heart size={18} />
      </button>
    );
  }

  const active = isInWishlist(product.id);

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (active) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`wishlist-toggle-btn ${active ? 'active' : ''} ${className}`}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart size={18} fill={active ? 'currentColor' : 'none'} />
    </button>
  );
}
