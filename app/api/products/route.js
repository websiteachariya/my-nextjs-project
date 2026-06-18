import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

/**
 * GET /api/products
 * Retrieves products list with optional category, search, and featured query filters.
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');
    const relatedTo = searchParams.get('relatedTo');

    let filteredList = [...db.products];

    // Filter by category
    if (category && category !== 'All') {
      filteredList = filteredList.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by search query
    if (search) {
      const query = search.toLowerCase().trim();
      filteredList = filteredList.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Sort & slice for featured items
    if (featured === 'true') {
      filteredList = filteredList.sort((a, b) => b.rating - a.rating).slice(0, 4);
    }

    // Filter for related recommendations (excluding specific ID, limits to 4 items)
    if (relatedTo) {
      const excludeId = parseInt(relatedTo, 10);
      filteredList = filteredList.filter((p) => p.id !== excludeId).slice(0, 4);
    }

    return NextResponse.json(filteredList);
  } catch (error) {
    console.error('API Products GET Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
