/**
 * TODO (Assessment Task - Frontend 2): Implement the product detail page.
 * - Fetch the single product by id from the API (GET /api/products/:id) using the route param.
 * - Show loading state while fetching.
 * - Show error state if the request fails or product is not found (404).
 * - Display the product name, description, price, and any other relevant fields.
 */


import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  category?: string;
};

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError(null);

    fetch(`/api/products/${id}`)
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data?.error || 'Product not found');
        }
        return res.json();
      })
      .then((data) => {
        setProduct(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div>
      <h1>{product.name}</h1>

      {product.description && <p>{product.description}</p>}

      <p>
        <strong>Price:</strong> ${product.price.toFixed(2)}
      </p>

      <button
  onClick={() => {
    const existingCart =
      JSON.parse(localStorage.getItem('cart') || '[]');

    const existingItem = existingCart.find(
      (item: any) => item.productId === product.id
    );

    let updatedCart;

    if (existingItem) {
      updatedCart = existingCart.map((item: any) =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...existingCart,
        { productId: product.id, quantity: 1 },
      ];
    }

    localStorage.setItem('cart', JSON.stringify(updatedCart));
    alert('Added to cart');
  }}
>
  Add to Cart
</button>

      {product.category && (
        <p>
          <strong>Category:</strong> {product.category}
        </p>
      )}
    </div>
  );
}

