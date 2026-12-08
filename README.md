# FOOD — full-stack food ordering demo

FOOD builds on my responsive React food storefront and connects it to an Express API and SQLite database. Visitors can browse a database-backed menu, manage a basket, place a sample pickup order, and retrieve its status by reference.

## Features

- Responsive menu with category filters, dish search, product details, and basket quantity controls.
- React checkout posts item IDs and quantities to the API; the server reloads current prices and calculates totals itself.
- SQLite stores menu records, orders, and order-item price snapshots in a single transaction.
- Order references allow status lookup without exposing the pickup note or any contact details.
- Request validation, Helmet security headers, JSON body limits, and a rate limit on order creation.
- No payment, delivery, phone number, or street address collection. Use a fictional pickup name in the public demo.
- Newsletter, social links, and restaurant contact details are visual sample content; they do not transmit user data.

## Technology

- React 19, React Router, Vite, and custom responsive CSS
- Node.js 24+, Express 5, and SQLite through Node's built-in `node:sqlite` module
- REST API with server-side validation and transactional order writes

## Run locally

Install dependencies once:

```bash
npm ci
```

Start the API in one terminal:

```bash
npm run dev:api
```

Start Vite in a second terminal:

```bash
npm run dev:web
```

Open the local URL printed by Vite. The Vite server proxies `/api` requests to Express. SQLite is created at `data/food.sqlite` by default. Set `DB_PATH` to move it. Node 24 is required for the built-in SQLite API.

For a production build and local preview:

```bash
npm run build
npm start
```

## API

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/menu` | List available menu items |
| `POST` | `/api/orders` | Validate and save a sample pickup order |
| `GET` | `/api/orders/:orderNumber` | Retrieve order items, total, and status |

Order totals are calculated from the database; client-submitted prices are never trusted. Orders and their item snapshots are committed atomically.

## Deployment and demo data

`render.yaml` configures a single Node web service that serves the built React app and the API. The free Render filesystem is temporary, so sample orders may reset when the service restarts or redeploys. Add a persistent disk or managed database before using it for real orders.

The menu photos are sample Unsplash downloads from my original storefront project. Their source IDs are listed in `public/images/README.md`. Replace them with approved, licensed restaurant photography before commercial use. Prices, menu items, ratings, and testimonials are sample content.

**Source code:** [GitHub repository](https://github.com/jasperhaniel-coder/food-order-platform)  
**Live demo:** [food-order-platform-m2n4.onrender.com](https://food-order-platform-m2n4.onrender.com)  
**API health:** [health endpoint](https://food-order-platform-m2n4.onrender.com/api/health)

