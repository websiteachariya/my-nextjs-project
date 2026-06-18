'use client';

import React from 'react';
import { Plus, Minus } from 'lucide-react';

/**
 * Quantity Selector component
 * @param {object} props
 * @param {number} props.quantity - Current selected quantity
 * @param {function} props.onChange - Triggered when quantity changes
 * @param {number} [props.max=10] - Max quantity limit
 * @param {number} [props.min=1] - Min quantity limit
 */
export default function QuantitySelector({ quantity, onChange, max = 10, min = 1 }) {
  const handleDecrease = () => {
    if (quantity > min) {
      onChange(quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (quantity < max) {
      onChange(quantity + 1);
    }
  };

  return (
    <div className="quantity-controls">
      <button 
        type="button"
        className="qty-btn"
        onClick={handleDecrease}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={16} />
      </button>
      <span className="qty-val">{quantity}</span>
      <button 
        type="button"
        className="qty-btn"
        onClick={handleIncrease}
        disabled={quantity >= max}
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
