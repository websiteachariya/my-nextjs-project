'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowRight, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/CartItem';
import { formatPrice } from '../../lib/utils';

/**
 * Dedicated Full Cart view page.
 */
export default function CartPage() {
  const { cart, getCartTotal, isMounted } = useCart();

  if (!isMounted) {
    return (
      <div className="text-center" style={{ padding: '8rem 0', fontWeight: '600', color: 'var(--text-muted)' }}>
        Loading your cart details...
      </div>
    );
  }

  const subTotal = getCartTotal();
  const tax = subTotal * 0.08;
  const shipping = subTotal >= 50 ? 0 : 5.99;
  const orderTotal = subTotal + tax + shipping;

  if (cart.length === 0) {
    return (
      <div className="empty-state" style={{ padding: '8rem 1.5rem' }}>
        <ShoppingBag size={64} className="empty-state-icon" />
        <h2 className="empty-state-title">Your Cart is Empty</h2>
        <p className="empty-state-text">
          Looks like you haven&apos;t added any products to your cart yet. Browse our collections to find items you love!
        </p>
        <Link href="/products" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Shopping Cart</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Review your items, update quantities, and proceed to checkout when ready.
        </p>
      </div>

      <div className="cart-page-layout">
        {/* Left Side: Cart Items List */}
        <div className="cart-page-items">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {cart.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link 
              href="/products" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--text-muted)',
                fontWeight: '600',
                fontSize: '0.9rem'
              }}
              className="footer-link"
            >
              <ArrowLeft size={16} />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>

        {/* Right Side: Order Summary Card */}
        <div className="cart-page-summary">
          <h3 className="summary-heading">Order Summary</h3>
          <div className="summary-details">
            <div className="summary-row">
              <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
              <span>{formatPrice(subTotal)}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping Fee</span>
              <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>

            {shipping > 0 && (
              <div 
                style={{ 
                  fontSize: '0.8rem', 
                  color: 'var(--primary)', 
                  fontWeight: '600', 
                  backgroundColor: 'rgba(99, 102, 241, 0.05)', 
                  padding: '0.55rem', 
                  borderRadius: 'var(--radius-sm)',
                  marginTop: '0.25rem'
                }}
              >
                💡 Add {formatPrice(50 - subTotal)} more for FREE shipping!
              </div>
            )}

            <div className="summary-row total">
              <span>Total Price</span>
              <span>{formatPrice(orderTotal)}</span>
            </div>
          </div>

          <Link href="/checkout" className="btn btn-primary btn-gradient" style={{ width: '100%' }}>
            <span>Proceed to Checkout</span>
            <ArrowRight size={16} />
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <ShieldCheck size={16} className="text-accent" style={{ color: 'var(--accent)' }} />
            <span>Secure checkouts. 30-day return policy.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
