/**
 * TODO (Assessment Task - Frontend 1): Implement the product list page.
 * - Fetch products from the API (GET /api/products) when the component mounts.
 * - Show a loading state while fetching.
 * - Show an error message if the request fails.
 * - Display the list of products (name, price, and a link to the product detail page).
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  category?: string; // safely added
};

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('none');

  useEffect(() => {
    fetch('/api/products')
      .then(async (res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  // derive categories safely
  const categories = Array.from(
    new Set(products.map((p) => p.category).filter(Boolean))
  ) as string[];

  // apply category filter
  let visibleProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // apply sorting
  if (sortBy === 'price-asc') {
    visibleProducts = [...visibleProducts].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortBy === 'price-desc') {
    visibleProducts = [...visibleProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div>
      <h1>Products</h1>

      {/* Filter & Sort */}
      <div style={{ marginBottom: '1rem' }}>
        <label>
          Category:{' '}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label style={{ marginLeft: '1rem' }}>
          Sort by:{' '}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="none">None</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </label>
      </div>

      {/* Product List */}
      <ul>
        {visibleProducts.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> – ${product.price.toFixed(2)}{' '}
            <Link to={`/products/${product.id}`}>View</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}



