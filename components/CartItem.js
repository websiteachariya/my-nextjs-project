'use client';

import React from 'react';
import { Trash2 } from 'lucide-react';
import QuantitySelector from './QuantitySelector';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/utils';

/**
 * Cart Item row component
 * @param {object} props
 * @param {object} props.item - Cart item containing {product, quantity}
 */
export default function CartItem({ item }) {
  const { product, quantity } = item;
  const { updateQuantity, removeFromCart } = useCart();

  const handleQuantityChange = (newQty) => {
    updateQuantity(product.id, newQty);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-img-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="cart-item-img"
        />
      </div>
      <div className="cart-item-details">
        <h4 className="cart-item-name">{product.name}</h4>
        
        <div className="cart-item-meta">
          <div className="cart-item-price-info">
            <span className="cart-item-price">{formatPrice(product.price)} each</span>
            <span className="cart-item-subtotal">{formatPrice(product.price * quantity)}</span>
          </div>

          <QuantitySelector
            quantity={quantity}
            onChange={handleQuantityChange}
            max={product.stock || 10}
          />
        </div>
      </div>

      <button
        type="button"
        className="cart-item-remove"
        onClick={() => removeFromCart(product.id)}
        aria-label={`Remove ${product.name} from cart`}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
