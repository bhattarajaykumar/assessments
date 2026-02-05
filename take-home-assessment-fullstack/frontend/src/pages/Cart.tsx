/**
 * TODO (Assessment Task - Frontend 3): Implement the cart page.
 * - Use local state (useState) or context to hold cart items: { productId, quantity }[].
 * - For each cart item, resolve the product (e.g. from GET /api/products or a single product fetch) to show name and price.
 * - Display each line item (product name, quantity, unit price, line total).
 * - Display the cart total (sum of line totals).
 * You may seed the cart with 1–2 items for demo, or add "Add to cart" on the product detail page.
 */
import { useEffect, useState } from 'react';

type CartItem = {
  productId: string;
  quantity: number;
};

type Product = {
  id: string;
  name: string;
  price: number;
};

export default function Cart() {
  // Seeded cart items (allowed per task)
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

useEffect(() => {
  const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
  setCartItems(storedCart);
}, []);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
    return <p>Loading cart...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  const cartLineItems = cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;

      const lineTotal = product.price * item.quantity;

      return {
        ...item,
        name: product.name,
        unitPrice: product.price,
        lineTotal,
      };
    })
    .filter(Boolean) as {
    productId: string;
    quantity: number;
    name: string;
    unitPrice: number;
    lineTotal: number;
  }[];

  const cartTotal = cartLineItems.reduce(
    (sum, item) => sum + item.lineTotal,
    0
  );

  return (
    <div>
      <h1>Cart</h1>

      {cartLineItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cartLineItems.map((item) => (
              <li key={item.productId}>
                <strong>{item.name}</strong> — Qty: {item.quantity} — $
                {item.unitPrice.toFixed(2)} each — Line Total: $
                {item.lineTotal.toFixed(2)}
              </li>
            ))}
          </ul>

          <h3>Total: ${cartTotal.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
}

