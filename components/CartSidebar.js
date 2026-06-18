'use client';

import React, { useEffect } from 'react';
import { X, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';
import { formatPrice } from '../lib/utils';

/**
 * Sliding Right Cart Sidebar drawer component
 */
export default function CartSidebar() {
  const { cart, getCartTotal, isCartOpen, setIsCartOpen, isMounted } = useCart();

  // Block scroll on page body when sliding cart drawer is active
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  if (!isMounted) return null;

  return (
    <>
      <div 
        className={`cart-drawer-overlay ${isCartOpen ? 'active' : ''}`} 
        onClick={() => setIsCartOpen(false)}
      />
      <aside className={`cart-drawer ${isCartOpen ? 'active' : ''}`} aria-label="Shopping Cart Drawer">
        <div className="cart-drawer-header">
          <div className="cart-drawer-title">
            <ShoppingBag size={20} style={{ color: 'var(--primary)' }} />
            <span>Shopping Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
          </div>
          <button 
            type="button" 
            className="cart-close-btn" 
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-items-container">
          {cart.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={48} className="empty-state-icon" />
              <h3 className="empty-state-title">Your cart is empty</h3>
              <p className="empty-state-text">
                Looks like you haven&apos;t added anything to your cart yet.
              </p>
              <button 
                type="button"
                onClick={() => setIsCartOpen(false)} 
                className="btn btn-primary"
                style={{ marginTop: '1rem' }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span className="cart-summary-total">{formatPrice(getCartTotal())}</span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Shipping and taxes calculated at checkout.
            </p>
            <Link 
              href="/checkout" 
              className="btn btn-gradient"
              onClick={() => setIsCartOpen(false)}
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/cart"
              className="btn btn-outline"
              onClick={() => setIsCartOpen(false)}
              style={{ width: '100%', fontSize: '0.9rem', padding: '0.5rem' }}
            >
              View Full Cart
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
