'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import CheckoutForm from '../../components/CheckoutForm';
import { formatPrice } from '../../lib/utils';

/**
 * Dedicated split-column Checkout routing page.
 */
export default function CheckoutPage() {
  const { cart, getCartTotal, isMounted } = useCart();

  if (!isMounted) {
    return (
      <div className="text-center" style={{ padding: '8rem 0', fontWeight: '600', color: 'var(--text-muted)' }}>
        Loading checkout details...
      </div>
    );
  }

  const subTotal = getCartTotal();
  const tax = subTotal * 0.08;
  const shipping = subTotal >= 50 ? 0 : 5.99;
  const orderTotal = subTotal + tax + shipping;

  // Render empty checkout screen only if there are no items (and no active order completion)
  if (cart.length === 0) {
    return (
      <div className="empty-state" style={{ padding: '8rem 1.5rem' }}>
        <ShoppingCart size={64} className="empty-state-icon" />
        <h2 className="empty-state-title">Your Cart is Empty</h2>
        <p className="empty-state-text">
          Please add items to your cart before attempting to proceed to checkout.
        </p>
        <Link href="/products" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="fade-in">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Checkout Details</h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Please complete your delivery details and choose your preferred payment option below.
        </p>
      </div>

      <div className="checkout-grid">
        {/* Left Side: Shipping Forms & Payment Radios */}
        <CheckoutForm />

        {/* Right Side: Simple Order Summary Card */}
        <div className="checkout-card checkout-summary-card">
          <h3 className="checkout-section-title">Order Receipt</h3>
          
          <div className="checkout-summary-items">
            {cart.map((item) => (
              <div key={item.product.id} className="checkout-summary-item">
                <span className="summary-item-name" title={item.product.name}>
                  {item.product.name}
                </span>
                <span className="summary-item-qty">x{item.quantity}</span>
                <span className="summary-item-price">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="summary-details">
            <div className="summary-row">
              <span>Cart Subtotal</span>
              <span>{formatPrice(subTotal)}</span>
            </div>
            <div className="summary-row">
              <span>Taxes (8%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping Fee</span>
              <span>{shipping === 0 ? 'Free Shipping' : formatPrice(shipping)}</span>
            </div>
            <div className="summary-row total">
              <span>Total Charged</span>
              <span>{formatPrice(orderTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
