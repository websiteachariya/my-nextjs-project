'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { products } from '../lib/products';
import ProductCard from '../components/ProductCard';

/**
 * E-commerce Landing Home Page
 */
export default function Home() {
  // Grab the 4 highest rated products to display as featured
  const featuredProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <div className="fade-in">
      {/* Hero Banner Section */}
      <section 
        className="slide-up"
        style={{
          background: 'var(--gradient)',
          borderRadius: 'var(--radius-lg)',
          padding: '4.5rem 3rem',
          color: 'var(--white)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.5rem',
          boxShadow: '0 20px 40px rgba(99, 102, 241, 0.15)',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '3.5rem'
        }}
      >
        {/* Glow Elements */}
        <div 
          style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '50%',
            filter: 'blur(50px)',
            top: '-50px',
            left: '-50px'
          }}
        />
        <div 
          style={{
            position: 'absolute',
            width: '200px',
            height: '200px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '50%',
            filter: 'blur(40px)',
            bottom: '-30px',
            right: '-30px'
          }}
        />

        <span 
          style={{ 
            fontSize: '0.85rem', 
            fontWeight: '800', 
            textTransform: 'uppercase', 
            letterSpacing: '2px',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            padding: '0.5rem 1rem',
            borderRadius: '9999px',
            backdropFilter: 'blur(8px)'
          }}
        >
          New Collection 2026
        </span>
        <h1 
          style={{ 
            fontSize: '3.25rem', 
            fontWeight: '800', 
            lineHeight: '1.15', 
            maxWidth: '750px',
            letterSpacing: '-1px'
          }}
        >
          Discover Essentials Designed for Modern Living
        </h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '600px', opacity: '0.9', fontWeight: '400' }}>
          Explore our collection of premium, handcrafted products chosen for simplicity, utility, and timeless design.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Link href="/products" className="btn btn-primary" style={{ backgroundColor: 'var(--white)', color: 'var(--primary)', boxShadow: '0 4px 14px rgba(0,0,0,0.1)' }}>
            <span>Shop Catalog</span>
            <ArrowRight size={16} />
          </Link>
          <Link href="/products?category=Electronics" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'var(--white)' }}>
            Latest Gadgets
          </Link>
        </div>
      </section>

      {/* Trust Badges */}
      <section 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2rem',
          marginBottom: '4.5rem'
        }}
      >
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', backgroundColor: 'var(--white)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <Truck size={32} style={{ color: 'var(--primary)', flexShrink: 0 }} />
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>Free Fast Shipping</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>On all domestic orders over $50</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', backgroundColor: 'var(--white)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <RotateCcw size={32} style={{ color: 'var(--secondary)', flexShrink: 0 }} />
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>30-Day Free Returns</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No questions asked return policy</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', backgroundColor: 'var(--white)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <Shield size={32} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '700' }}>100% Secure Checkout</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>SSL encrypted payments and details</p>
          </div>
        </div>
      </section>

      {/* Category Shortcuts Section */}
      <section style={{ marginBottom: '4.5rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '2rem', position: 'relative' }}>
          Shop by Category
          <span style={{ content: '""', position: 'absolute', bottom: '-6px', left: 0, width: '40px', height: '3px', background: 'var(--gradient)', borderRadius: '9999px' }} />
        </h2>
        <div 
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {/* Category Card: Electronics */}
          <Link href="/products?category=Electronics" className="category-card" style={{ display: 'block', position: 'relative', height: '200px', borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            <img src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80" alt="Electronics" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.2) 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.5rem' }}>
              <h3 style={{ color: 'var(--white)', fontSize: '1.25rem' }}>Electronics</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Discover state-of-the-art gadgets & devices</p>
            </div>
          </Link>
          {/* Category Card: Fashion */}
          <Link href="/products?category=Fashion" className="category-card" style={{ display: 'block', position: 'relative', height: '200px', borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=80" alt="Fashion" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.2) 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.5rem' }}>
              <h3 style={{ color: 'var(--white)', fontSize: '1.25rem' }}>Fashion & Apparel</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Modern, minimalist clothing and gear</p>
            </div>
          </Link>
          {/* Category Card: Home */}
          <Link href="/products?category=Home" className="category-card" style={{ display: 'block', position: 'relative', height: '200px', borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80" alt="Home" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0.2) 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.5rem' }}>
              <h3 style={{ color: 'var(--white)', fontSize: '1.25rem' }}>Home & Living</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Elevate your physical spaces & lifestyle</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '1.75rem', position: 'relative' }}>
              Featured Products
              <span style={{ content: '""', position: 'absolute', bottom: '-6px', left: 0, width: '40px', height: '3px', background: 'var(--gradient)', borderRadius: '9999px' }} />
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Top picks recommended by our curators.</p>
          </div>
          <Link href="/products" className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
            <span>View All</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <style jsx global>{`
        .category-card {
          transition: var(--transition);
        }
        .category-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg) !important;
        }
        .category-card img {
          transition: transform 0.5s ease;
        }
        .category-card:hover img {
          transform: scale(1.04);
        }
      `}</style>
    </div>
  );
}
