'use client';

import React, { useState } from 'react';
import { Heart, ShoppingCart, Star, ShieldCheck, RefreshCw, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '../../../context/CartContext';
import { useWishlist } from '../../../context/WishlistContext';
import { products } from '../../../lib/products';
import { formatPrice } from '../../../lib/utils';
import QuantitySelector from '../../../components/QuantitySelector';
import ProductCard from '../../../components/ProductCard';

/**
 * Product detail page.
 * Uses React.use(params) to unwrap Next.js 15 route parameters on the client side.
 */
export default function ProductDetail({ params }) {
  // Unwrap parameters per Next.js 15 standards
  const resolvedParams = React.use(params);
  const productId = parseInt(resolvedParams.id, 10);

  const product = products.find((p) => p.id === productId);
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist, isMounted } = useWishlist();

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="empty-state" style={{ padding: '6rem 1.5rem' }}>
        <h2 className="empty-state-title">Product Not Found</h2>
        <p className="empty-state-text">
          The product you are looking for does not exist or has been removed from our catalog.
        </p>
        <Link href="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  const inWishlist = isMounted ? isInWishlist(product.id) : false;

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  // Find related products in the same category (excluding current)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const renderStars = (rating) => {
    const stars = [];
    const floorRating = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= floorRating) {
        stars.push(<Star key={i} size={16} className="star-icon" />);
      } else {
        stars.push(<Star key={i} size={16} className="star-icon empty" />);
      }
    }
    return stars;
  };

  return (
    <div className="fade-in">
      {/* Back Button */}
      <Link 
        href="/products" 
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'var(--text-muted)',
          fontWeight: '600',
          marginBottom: '1.5rem',
          fontSize: '0.9rem',
          transition: 'var(--transition)'
        }}
        className="footer-link"
      >
        <ArrowLeft size={16} />
        <span>Back to Collection</span>
      </Link>

      {/* Main product display */}
      <div className="detail-layout">
        {/* Left Side Image */}
        <div className="detail-image-panel">
          <img
            src={product.image}
            alt={product.name}
            className="detail-image"
          />
        </div>

        {/* Right Side Info */}
        <div className="detail-info-panel">
          <div>
            <span className="detail-category">{product.category}</span>
            <h1 className="detail-title" style={{ marginTop: '0.25rem' }}>{product.name}</h1>
          </div>

          {/* Rating */}
          <div className="rating-container">
            <div style={{ display: 'flex' }}>
              {renderStars(product.rating)}
            </div>
            <span className="rating-value" style={{ fontSize: '0.95rem' }}>
              {product.rating} (Rating)
            </span>
          </div>

          {/* Pricing & Stock status */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.5rem' }}>
            <span className="detail-price">{formatPrice(product.price)}</span>
            {product.stock > 5 ? (
              <span className="stock-status in-stock">✓ In Stock ({product.stock})</span>
            ) : product.stock > 0 ? (
              <span className="stock-status low-stock">⚠ Only {product.stock} Left!</span>
            ) : (
              <span className="stock-status out-of-stock">✗ Out of Stock</span>
            )}
          </div>

          <p className="detail-description">{product.description}</p>

          {/* Checkout controls */}
          <div className="detail-actions">
            {product.stock > 0 ? (
              <div className="quantity-picker-wrapper">
                <span className="quantity-label">Quantity:</span>
                <QuantitySelector
                  quantity={quantity}
                  onChange={setQuantity}
                  max={Math.min(product.stock, 10)}
                />
              </div>
            ) : null}

            <div className="buy-buttons">
              <button
                type="button"
                className="btn btn-primary btn-gradient"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                style={{ flexGrow: 1 }}
              >
                <ShoppingCart size={18} />
                <span>Add to Cart - {formatPrice(product.price * quantity)}</span>
              </button>

              <button
                type="button"
                className={`btn btn-outline ${inWishlist ? 'active' : ''}`}
                onClick={handleWishlistToggle}
                style={{
                  color: inWishlist ? 'var(--secondary)' : 'inherit',
                  borderColor: inWishlist ? 'var(--secondary)' : 'var(--border)'
                }}
                aria-label="Toggle wishlist"
              >
                <Heart size={18} fill={inWishlist ? 'var(--secondary)' : 'none'} />
                <span>{inWishlist ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>
          </div>

          {/* Core Values */}
          <div 
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '0.75rem', 
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              border: '1px solid var(--border)',
              padding: '1rem',
              borderRadius: 'var(--radius)'
            }}
          >
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <ShieldCheck size={16} style={{ color: 'var(--accent)' }} />
              <span>1 Year warranty card included.</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <RefreshCw size={16} style={{ color: 'var(--primary)' }} />
              <span>30-Day simple and free refunds options.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related items section */}
      {relatedProducts.length > 0 && (
        <section className="related-section">
          <h2 className="related-title">You May Also Like</h2>
          <div className="products-grid">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
