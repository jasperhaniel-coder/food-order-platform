import express from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';
import { db, menuStatements } from './database.js';

const app = express();
const port = Number(process.env.PORT) || 4101;
const distDirectory = resolve('dist');
app.disable('x-powered-by');
if (process.env.RENDER === 'true') app.set('trust proxy', 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-site' } }));
app.use(express.json({ limit: '24kb' }));
app.use((req, _res, next) => { if (req.body == null) req.body = {}; next(); });

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/api/menu', (_req, res) => res.json({ items: menuStatements.list.all() }));

const orderLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many demo orders. Please try again later.' },
});

app.post('/api/orders', orderLimiter, (req, res, next) => {
  try {
    const customerName = typeof req.body.customerName === 'string' ? req.body.customerName.trim() : '';
    const note = typeof req.body.note === 'string' ? req.body.note.trim() : '';
    const { items } = req.body;
    if (customerName.length < 2 || customerName.length > 80) {
      return res.status(400).json({ message: 'Enter a pickup name between 2 and 80 characters.' });
    }
    if (note.length > 240) return res.status(400).json({ message: 'Kitchen note must be 240 characters or fewer.' });
    if (!Array.isArray(items) || items.length < 1 || items.length > 20) {
      return res.status(400).json({ message: 'Choose between 1 and 20 menu items.' });
    }

    const quantities = new Map();
    for (const item of items) {
      if (!item || typeof item.id !== 'string' || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) {
        return res.status(400).json({ message: 'Each item needs a menu ID and a quantity from 1 to 20.' });
      }
      quantities.set(item.id, (quantities.get(item.id) || 0) + item.quantity);
    }
    const orderItems = [...quantities].map(([id, quantity]) => {
      const menuItem = menuStatements.byId.get(id);
      if (!menuItem) throw Object.assign(new Error('A selected menu item is unavailable.'), { status: 400 });
      if (quantity > 20) throw Object.assign(new Error('A menu item quantity cannot exceed 20.'), { status: 400 });
      return { ...menuItem, quantity, lineTotal: menuItem.price * quantity };
    });
    const total = orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const orderNumber = `FD-${randomBytes(4).toString('hex').toUpperCase()}`;
    db.exec('BEGIN IMMEDIATE');
    let orderId;
    try {
      const result = db.prepare(`
        INSERT INTO orders (order_number, customer_name, note, total)
        VALUES (?, ?, ?, ?)
      `).run(orderNumber, customerName, note, total);
      const addItem = db.prepare(`
        INSERT INTO order_items (order_id, menu_item_id, name_snapshot, unit_price, quantity)
        VALUES (?, ?, ?, ?, ?)
      `);
      orderItems.forEach((item) => addItem.run(result.lastInsertRowid, item.id, item.name, item.price, item.quantity));
      orderId = result.lastInsertRowid;
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
    return res.status(201).json({ order: getOrder(orderNumber, orderId) });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    return next(error);
  }
});

function getOrder(orderNumber, knownId) {
  const order = knownId
    ? db.prepare('SELECT id, order_number AS orderNumber, customer_name AS customerName, total, status, created_at AS createdAt FROM orders WHERE id = ?').get(knownId)
    : db.prepare('SELECT id, order_number AS orderNumber, customer_name AS customerName, total, status, created_at AS createdAt FROM orders WHERE order_number = ?').get(orderNumber);
  if (!order) return null;
  const items = db.prepare(`
    SELECT menu_item_id AS id, name_snapshot AS name, unit_price AS unitPrice, quantity
    FROM order_items WHERE order_id = ? ORDER BY id
  `).all(order.id).map((item) => ({ ...item, lineTotal: item.unitPrice * item.quantity }));
  return { ...order, items };
}

app.get('/api/orders/:orderNumber', (req, res) => {
  const order = getOrder(req.params.orderNumber.toUpperCase());
  if (!order) return res.status(404).json({ message: 'We could not find that sample order.' });
  return res.json({ order });
});

app.use('/api', (_req, res) => res.status(404).json({ message: 'API route not found.' }));
app.use(express.static(distDirectory, { index: false, maxAge: '1h' }));
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
  return res.sendFile(resolve(distDirectory, 'index.html'), (error) => { if (error) next(error); });
});
app.use((error, _req, res, _next) => {
  console.error(error);
  if (res.headersSent) return;
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Request body must be valid JSON.' });
  return res.status(500).json({ message: 'Something went wrong on the server.' });
});

app.listen(port, '0.0.0.0', () => console.log(`FOOD API ready on port ${port}`));
