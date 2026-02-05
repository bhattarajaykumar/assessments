const { ordersStore, products } = require('../data/mockData');

function listOrders(_req, res) {
  res.json(ordersStore);
}

function createOrder(req, res) {
  const body = req.body || {};
  const customerEmail = body.customerEmail ?? 'guest@example.com';
  const items = body.items ?? [];

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item' });
  }

  const orderItems = [];
  let totalAmount = 0;

  for (const item of items) {
    const product = products.find(
      (p) => String(p.id) === String(item.productId)
    );

    if (!product) {
      return res
        .status(400)
        .json({ error: `Invalid productId: ${item.productId}` });
    }

    const quantity = Number(item.quantity);

    if (!Number.isInteger(quantity) || quantity <= 0) {
      return res
        .status(400)
        .json({ error: `Invalid quantity for productId: ${item.productId}` });
    }

    const unitPrice = product.price;

    orderItems.push({
      productId: product.id,
      quantity,
      unitPrice,
    });

    totalAmount += unitPrice * quantity;
  }

  const newOrder = {
    id: `ord${ordersStore.length + 1}`,
    customerEmail,
    items: orderItems,
    totalAmount: Math.round(totalAmount * 100) / 100,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  ordersStore.push(newOrder);

  res.status(201).json(newOrder);
}

module.exports = { listOrders, createOrder };
