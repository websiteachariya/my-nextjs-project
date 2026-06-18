'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, SlidersHorizontal, Info } from 'lucide-react';
import { products } from '../../lib/products';
import ProductCard from '../../components/ProductCard';

/**
 * Product Catalog main content component.
 */
function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  // Sync state with url parameter adjustments (e.g. logo resets or links)
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  const categories = ['All', 'Electronics', 'Fashion', 'Home'];

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const params = new URLSearchParams(searchParams.toString());
    if (category === 'All') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    router.push(`/products?${params.toString()}`);
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    const params = new URLSearchParams(searchParams.toString());
    if (!val.trim()) {
      params.delete('search');
    } else {
      params.set('search', val);
    }
    router.replace(`/products?${params.toString()}`);
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fade-in">
      <div className="catalog-header">
        <div>
          <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Our Collection</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Elevate your everyday routine with our top-tier items.
          </p>
        </div>

        {/* Interactive Search Bar */}
        <div className="search-bar-container">
          <Search size={18} className="search-icon-inside" />
          <input
            type="text"
            className="search-input"
            placeholder="Search products by title or description..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        {/* Tab Selection Filter Bar */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            borderTop: '1px solid var(--border)',
            paddingTop: '1.25rem'
          }}
        >
          <div className="filter-categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>
            <SlidersHorizontal size={14} />
            <span>Found {filteredProducts.length} items</span>
          </div>
        </div>
      </div>

      {/* Grid list of Products */}
      {filteredProducts.length === 0 ? (
        <div className="empty-state" style={{ margin: '4rem 0' }}>
          <Info size={48} className="empty-state-icon" />
          <h3 className="empty-state-title">No products matches</h3>
          <p className="empty-state-text">
            {`We couldn't find any results for "${searchQuery}" under "${selectedCategory}". Check spelling or browse other categories.`}
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setSearchQuery('');
              handleCategoryChange('All');
            }}
          >
            Reset Catalog
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Main catalog page, wrapping contents inside Suspense for searchParams parsing.
 */
export default function ProductsCatalog() {
  return (
    <Suspense fallback={
      <div className="text-center" style={{ padding: '6rem 0', fontWeight: '600', color: 'var(--text-muted)' }}>
        Loading products catalog...
      </div>
    }>
      <ProductsCatalogContent />
    </Suspense>
  );
}
