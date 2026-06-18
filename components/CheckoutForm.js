'use client';

import React, { useState } from 'react';
import { CreditCard, Wallet, Smartphone, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';
import Link from 'next/link';

/**
 * Checkout billing and payment form component.
 * Validates inputs client-side, places mock orders, and wipes the cart on success.
 */
export default function CheckoutForm() {
  const { cart, getCartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });
  const [errors, setErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderInfo, setOrderInfo] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when editing field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone Number is required';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone)) {
      tempErrors.phone = 'Invalid phone number format';
    }
    if (!formData.address.trim()) tempErrors.address = 'Address is required';
    if (!formData.city.trim()) tempErrors.city = 'City is required';
    if (!formData.state.trim()) tempErrors.state = 'State is required';
    if (!formData.zip.trim()) {
      tempErrors.zip = 'ZIP Code is required';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Mock API processing delay
    setTimeout(() => {
      const mockOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
      const subTotal = getCartTotal();
      const tax = subTotal * 0.08;
      const shipping = subTotal >= 50 ? 0 : 5.99;
      const totalCharge = subTotal + tax + shipping;

      setOrderInfo({
        orderId: mockOrderId,
        total: totalCharge,
        name: formData.fullName,
        email: formData.email,
        payment: paymentMethod
      });
      setIsSubmitting(false);
      setOrderSuccess(true);
      clearCart(); // Reset cart states upon placing order
    }, 1500);
  };

  if (orderSuccess && orderInfo) {
    return (
      <div className="success-modal-overlay show">
        <div className="success-modal">
          <div className="success-icon-wrapper">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="success-title">Order Placed Successfully!</h2>
          <p className="success-text">
            Thank you for shopping with us, <strong>{orderInfo.name}</strong>. We have sent a purchase invoice confirmation to <strong>{orderInfo.email}</strong>.
          </p>
          <div className="success-details">
            <div className="success-detail-row">
              <span className="success-detail-label">Order ID:</span>
              <span className="success-detail-value">{orderInfo.orderId}</span>
            </div>
            <div className="success-detail-row">
              <span className="success-detail-label">Payment Method:</span>
              <span className="success-detail-value" style={{ textTransform: 'uppercase' }}>
                {orderInfo.payment.replace('_', ' ')}
              </span>
            </div>
            <div className="success-detail-row">
              <span className="success-detail-label">Total Amount:</span>
              <span className="success-detail-value" style={{ color: 'var(--accent)' }}>
                {formatPrice(orderInfo.total)}
              </span>
            </div>
            <div className="success-detail-row">
              <span className="success-detail-label">Estimated Delivery:</span>
              <span className="success-detail-value">3-5 Business Days</span>
            </div>
          </div>
          <Link href="/products" className="btn btn-primary" style={{ width: '100%' }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="checkout-card" noValidate>
      <div>
        <h3 className="checkout-section-title">
          <span>1. Customer Details</span>
        </h3>
        <div className="form-grid" style={{ marginTop: '1.25rem' }}>
          <div className="form-group col-span-2">
            <label className="form-label" htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              className={`form-input ${errors.fullName ? 'invalid' : ''}`}
              placeholder="Jane Doe"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            {errors.fullName && <span className="form-error">{errors.fullName}</span>}
          </div>

          <div className="form-group col-span-2">
            <label className="form-label" htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-input ${errors.email ? 'invalid' : ''}`}
              placeholder="jane.doe@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group col-span-2">
            <label className="form-label" htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className={`form-input ${errors.phone ? 'invalid' : ''}`}
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>

          <div className="form-group col-span-2">
            <label className="form-label" htmlFor="address">Street Address</label>
            <input
              type="text"
              id="address"
              name="address"
              className={`form-input ${errors.address ? 'invalid' : ''}`}
              placeholder="456 Maple Avenue"
              value={formData.address}
              onChange={handleChange}
              required
            />
            {errors.address && <span className="form-error">{errors.address}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              className={`form-input ${errors.city ? 'invalid' : ''}`}
              placeholder="San Francisco"
              value={formData.city}
              onChange={handleChange}
              required
            />
            {errors.city && <span className="form-error">{errors.city}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="state">State / Region</label>
            <input
              type="text"
              id="state"
              name="state"
              className={`form-input ${errors.state ? 'invalid' : ''}`}
              placeholder="CA"
              value={formData.state}
              onChange={handleChange}
              required
            />
            {errors.state && <span className="form-error">{errors.state}</span>}
          </div>

          <div className="form-group col-span-2">
            <label className="form-label" htmlFor="zip">ZIP / Postal Code</label>
            <input
              type="text"
              id="zip"
              name="zip"
              className={`form-input ${errors.zip ? 'invalid' : ''}`}
              placeholder="94103"
              value={formData.zip}
              onChange={handleChange}
              required
            />
            {errors.zip && <span className="form-error">{errors.zip}</span>}
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <h3 className="checkout-section-title">
          <span>2. Payment Option</span>
        </h3>
        <div className="payment-methods">
          <div
            className={`payment-method-card ${paymentMethod === 'credit_card' ? 'active' : ''}`}
            onClick={() => setPaymentMethod('credit_card')}
          >
            <CreditCard className="payment-method-icon" size={24} />
            <span className="payment-method-title">Credit Card</span>
          </div>

          <div
            className={`payment-method-card ${paymentMethod === 'upi' ? 'active' : ''}`}
            onClick={() => setPaymentMethod('upi')}
          >
            <Smartphone className="payment-method-icon" size={24} />
            <span className="payment-method-title">UPI</span>
          </div>

          <div
            className={`payment-method-card ${paymentMethod === 'wallet' ? 'active' : ''}`}
            onClick={() => setPaymentMethod('wallet')}
          >
            <Wallet className="payment-method-icon" size={24} />
            <span className="payment-method-title">Wallet</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button
          type="submit"
          disabled={cart.length === 0 || isSubmitting}
          className="btn btn-gradient"
          style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}
        >
          {isSubmitting ? 'Processing Payment...' : `Place Secure Order`}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <ShieldCheck size={16} className="text-accent" style={{ color: 'var(--accent)' }} />
          <span>Secured with 256-bit SSL encryption</span>
        </div>
      </div>
    </form>
  );
}
