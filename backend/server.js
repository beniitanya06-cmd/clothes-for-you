import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CATALOG,
  PROMO_CODES,
  FREE_SHIPPING_THRESHOLD_INR,
  STANDARD_SHIPPING_INR,
} from './data/catalog.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SUBSCRIBERS_FILE = path.join(__dirname, 'data', 'subscribers.json');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

function calculatePromoDiscount(subtotalInr, code) {
  if (!code) return 0;
  const entry = PROMO_CODES[String(code).trim().toUpperCase()];
  if (!entry) return 0;
  if (entry.type === 'percent') {
    return Math.round((subtotalInr * entry.value) / 100);
  }
  return Math.min(subtotalInr, entry.value);
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'kora-and-loom-api' });
});

app.get('/api/products', (req, res) => {
  const { category, size, color, minPrice, maxPrice, q, sort } = req.query;

  let results = CATALOG.filter((item) => {
    if (
      category &&
      category !== 'All' &&
      !item.collections.includes(category) &&
      item.category !== category
    ) {
      return false;
    }
    if (size && size !== 'all' && item.outOfStockSizes.includes(size)) {
      return false;
    }
    if (color && color !== 'all' && !item.colorways.includes(color)) {
      return false;
    }
    if (minPrice && item.priceInr < Number(minPrice)) {
      return false;
    }
    if (maxPrice && item.priceInr > Number(maxPrice)) {
      return false;
    }
    if (q) {
      const needle = String(q).toLowerCase();
      const matches =
        item.title.toLowerCase().includes(needle) ||
        item.fabricSummary.toLowerCase().includes(needle) ||
        item.category.toLowerCase().includes(needle);
      if (!matches) return false;
    }
    return true;
  });

  if (sort === 'price-asc') {
    results = [...results].sort((a, b) => a.priceInr - b.priceInr);
  } else if (sort === 'price-desc') {
    results = [...results].sort((a, b) => b.priceInr - a.priceInr);
  } else if (sort === 'newest') {
    results = [...results].sort((a, b) => b.releaseOrder - a.releaseOrder);
  } else {
    results = [...results].sort((a, b) => a.featuredRank - b.featuredRank);
  }

  res.json({ count: results.length, products: results });
});

app.get('/api/products/:id', (req, res) => {
  const product = CATALOG.find((item) => item.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  return res.json(product);
});

app.post('/api/promo/validate', (req, res) => {
  const { code, subtotalInr = 0 } = req.body || {};
  const normalized = String(code || '').trim().toUpperCase();
  const promo = PROMO_CODES[normalized];

  if (!promo) {
    return res.status(400).json({
      valid: false,
      error: 'Promo code not recognized. Try AUTUMN10 or LOOM500.',
    });
  }

  const discountInr = calculatePromoDiscount(Number(subtotalInr) || 0, normalized);
  return res.json({
    valid: true,
    promo,
    discountInr,
  });
});

app.post('/api/checkout', (req, res) => {
  const { items = [], promoCode = '' } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Shopping bag cannot be empty.' });
  }

  let subtotalInr = 0;
  for (const line of items) {
    const product = CATALOG.find((p) => p.id === line.id);
    if (!product) {
      return res.status(400).json({ error: `Unknown product: ${line.id}` });
    }
    if (product.outOfStockSizes.includes(line.size)) {
      return res.status(409).json({
        error: `${product.title} in size ${line.size} is currently out of stock.`,
      });
    }
    const qty = Math.max(1, Number(line.quantity) || 1);
    subtotalInr += product.priceInr * qty;
  }

  const discountInr = calculatePromoDiscount(subtotalInr, promoCode);
  const afterDiscountInr = Math.max(0, subtotalInr - discountInr);
  const shippingInr =
    afterDiscountInr >= FREE_SHIPPING_THRESHOLD_INR ? 0 : STANDARD_SHIPPING_INR;
  const totalInr = afterDiscountInr + shippingInr;

  const orderId = `KL-${Date.now().toString(36).toUpperCase()}`;

  return res.status(201).json({
    orderId,
    status: 'reserved',
    subtotalInr,
    discountInr,
    shippingInr,
    totalInr,
    currency: 'INR',
  });
});

app.post('/api/newsletter', async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  let subscribers = [];
  try {
    const raw = await fs.readFile(SUBSCRIBERS_FILE, 'utf8');
    subscribers = JSON.parse(raw);
  } catch {
    subscribers = [];
  }

  if (!subscribers.some((entry) => entry.email === email)) {
    subscribers.push({ email, subscribedAt: new Date().toISOString() });
    await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2));
  }

  return res.status(201).json({
    subscribed: true,
    email,
    message: `Subscribed ${email} to seasonal dispatches.`,
  });
});

app.listen(PORT, () => {
  console.log(`Kora & Loom API listening on http://localhost:${PORT}`);
});
