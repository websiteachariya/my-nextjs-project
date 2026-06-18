'use client';

import React from 'react';
import Link from 'next/link';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import WishlistButton from './WishlistButton';
import { formatPrice } from '../lib/utils';

/**
 * Product Card component
 * @param {object} props
 * @param {object} props.product - Product data object
 */
export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const renderStars = (rating) => {
    const stars = [];
    const floorRating = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= floorRating) {
        stars.push(<Star key={i} size={14} className="star-icon" />);
      } else {
        stars.push(<Star key={i} size={14} className="star-icon empty" />);
      }
    }
    return stars;
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <div className="product-card-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-card-image"
          loading="lazy"
        />
        <WishlistButton product={product} />
        {product.stock <= 5 && product.stock > 0 && (
          <span className="product-card-badge" style={{ backgroundColor: '#f59e0b' }}>Low Stock</span>
        )}
        {product.stock === 0 && (
          <span className="product-card-badge" style={{ backgroundColor: '#ef4444' }}>Out of Stock</span>
        )}
      </div>
      <div className="product-card-content">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-title">{product.name}</h3>
        
        <div className="rating-container">
          <div className="rating-container" style={{ display: 'flex' }}>
            {renderStars(product.rating)}
          </div>
          <span className="rating-value">{product.rating}</span>
        </div>

        <div className="product-card-footer">
          <span className="product-card-price">{formatPrice(product.price)}</span>
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn btn-primary product-card-action"
            disabled={product.stock === 0}
            title="Add to Cart"
          >
            <ShoppingCart size={14} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </Link>
  );
}
