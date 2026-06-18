'use client';

import React from 'react';
import Navbar from './Navbar';

/**
 * Header wrapper component containing the promo banner and navbar.
 */
export default function Header() {
  return (
    <>
      <div 
        style={{
          background: 'var(--gradient)',
          color: 'var(--white)',
          padding: '0.45rem 1rem',
          fontSize: '0.8rem',
          fontWeight: '700',
          textAlign: 'center',
          letterSpacing: '0.5px',
          textTransform: 'uppercase'
        }}
      >
        ✨ Summer Sale: Free shipping on orders over $50! ✨
      </div>
      <Navbar />
    </>
  );
}
