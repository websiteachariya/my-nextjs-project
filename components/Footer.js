'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';

/**
 * Footer component with brand, links columns, and social widgets
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      style={{
        backgroundColor: '#0f172a',
        color: '#94a3b8',
        padding: '4rem 1.5rem 2rem 1.5rem',
        borderTop: '1px solid #1e293b',
        marginTop: 'auto'
      }}
    >
      <div 
        style={{
          maxWidth: 'var(--max-width)',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}
      >
        {/* Brand Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link 
            href="/" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              color: 'var(--white)',
              fontSize: '1.35rem',
              fontWeight: '800',
              fontFamily: 'Outfit, sans-serif'
            }}
          >
            <ShoppingCart size={22} style={{ color: 'var(--primary)' }} />
            <span style={{
              background: 'var(--gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              ShopSphere
            </span>
          </Link>
          <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: '#64748b' }}>
            Elevating your daily lifestyle with curated top-quality essentials. Fast shipping, easy returns, and 24/7 service.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <a href="#" className="social-link" style={{ color: '#64748b', transition: 'var(--transition)' }} aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" className="social-link" style={{ color: '#64748b', transition: 'var(--transition)' }} aria-label="Twitter">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="#" className="social-link" style={{ color: '#64748b', transition: 'var(--transition)' }} aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="social-link" style={{ color: '#64748b', transition: 'var(--transition)' }} aria-label="Github">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
          </div>
        </div>

        {/* Links: Catalog */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ color: 'var(--white)', fontFamily: 'Outfit', fontWeight: '600' }}>Shop Catalog</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
            <li><Link href="/products?category=Electronics" style={{ transition: 'var(--transition)' }} className="footer-link">Electronics</Link></li>
            <li><Link href="/products?category=Fashion" style={{ transition: 'var(--transition)' }} className="footer-link">Fashion & Apparel</Link></li>
            <li><Link href="/products?category=Home" style={{ transition: 'var(--transition)' }} className="footer-link">Home & Living</Link></li>
            <li><Link href="/products" style={{ transition: 'var(--transition)' }} className="footer-link">All Products</Link></li>
          </ul>
        </div>

        {/* Links: Customer Service */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ color: 'var(--white)', fontFamily: 'Outfit', fontWeight: '600' }}>Customer Care</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
            <li><a href="#" style={{ transition: 'var(--transition)' }} className="footer-link">Shipping & Delivery</a></li>
            <li><a href="#" style={{ transition: 'var(--transition)' }} className="footer-link">Returns & Refunds</a></li>
            <li><a href="#" style={{ transition: 'var(--transition)' }} className="footer-link">FAQ & Support</a></li>
            <li><a href="#" style={{ transition: 'var(--transition)' }} className="footer-link">Track Your Order</a></li>
          </ul>
        </div>

        {/* Links: Company */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h4 style={{ color: 'var(--white)', fontFamily: 'Outfit', fontWeight: '600' }}>Our Company</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem' }}>
            <li><a href="#" style={{ transition: 'var(--transition)' }} className="footer-link">About ShopSphere</a></li>
            <li><a href="#" style={{ transition: 'var(--transition)' }} className="footer-link">Careers</a></li>
            <li><a href="#" style={{ transition: 'var(--transition)' }} className="footer-link">Privacy Policy</a></li>
            <li><a href="#" style={{ transition: 'var(--transition)' }} className="footer-link">Terms & Conditions</a></li>
          </ul>
        </div>
      </div>

      <div 
        style={{
          maxWidth: 'var(--max-width)',
          margin: '0 auto',
          paddingTop: '2rem',
          borderTop: '1px solid #1e293b',
          textAlign: 'center',
          fontSize: '0.85rem',
          color: '#475569',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem'
        }}
      >
        <p>&copy; {currentYear} ShopSphere Inc. All rights reserved.</p>
        <p style={{ fontSize: '0.75rem' }}>Designed with ❤️ for premium customer experiences.</p>
      </div>

      <style jsx global>{`
        .footer-link:hover {
          color: var(--white);
          padding-left: 2px;
        }
        .social-link:hover {
          color: var(--primary) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
}
