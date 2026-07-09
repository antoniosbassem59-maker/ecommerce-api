# E-Commerce Backend API

A fully functional E-Commerce Backend API built from scratch with **Node.js**, **Express.js**, and **MongoDB**. This project implements the complete server-side of an online store: category and product management, a checkout flow that validates stock and calculates totals server-side, order tracking, centralized error handling, and request sanitization.

## Features

- MVC architecture (models, controllers, routes, middleware, utils, config, db)
- Category CRUD API
- Product CRUD API with filtering (`category`, `minPrice`, `maxPrice`, `inStock`, `search`)
- Order/Checkout API: validates stock, calculates `totalPrice` server-side, snapshots item name/price, reduces product stock
- Order status updates with enum validation
- Centralized error handling (`AppError`, `asyncHandler`, custom `errorHandler` middleware)
- Request sanitization against NoSQL injection (`express-mongo-sanitize`)
- Request validation (`express-validator`) on checkout and status update routes
- Consistent JSON response shape: `{ status, message, data }`
- Database seed script with sample Categories and Products

## Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**

## Folder Structure

```
ecommerce-api/
├── models/          # Mongoose schemas (Category, Product, Order)
├── controllers/      # Business logic
├── routes/           # API endpoints
├── middleware/        # Error handling, 404, validation
├── utils/            # AppError, asyncHandler, sendResponse
├── config/           # App configuration
├── db/                # connectDB
├── app.js
├── seed.js
├── .env.example
├── .gitignore
├── package.json
└── ecommerce-api.postman_collection.json
```

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ecommerce-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy `.env.example` to `.env` and fill in your own values:

```bash
cp .env.example .env
```

### 4. Seed the database

```bash
npm run seed
```

### 5. Run the development server

```bash
npm run dev
```

The API will be available at `http://localhost:5000` (or the `PORT` you configured).

## Environment Variables

| Variable    | Description                              | Example                                       |
|-------------|-------------------------------------------|------------------------------------------------|
| `PORT`      | Port the Express server listens on       | `5000`                                          |
| `NODE_ENV`  | Environment mode                          | `development`                                   |
| `MONGO_URI` | MongoDB connection string                 | `mongodb://127.0.0.1:27017/ecommerce-api`      |

## API Endpoints

| Method | Endpoint                       | Description                                  |
|--------|----------------------------------|-----------------------------------------------|
| GET    | `/api/categories`               | Get all categories                            |
| GET    | `/api/categories/:id`            | Get a single category                        |
| POST   | `/api/categories`                | Create a new category                        |
| PUT    | `/api/categories/:id`            | Update a category                            |
| DELETE | `/api/categories/:id`            | Delete a category                            |
| GET    | `/api/products`                  | Get all products (supports filtering)        |
| GET    | `/api/products/:id`              | Get a single product (populates category)    |
| POST   | `/api/products`                  | Create a new product                         |
| PUT    | `/api/products/:id`              | Update a product                             |
| DELETE | `/api/products/:id`              | Delete a product                             |
| GET    | `/api/orders`                    | Get all orders                               |
| GET    | `/api/orders/:id`                 | Get a single order                           |
| POST   | `/api/orders`                     | Place a new order (checkout)                 |
| PATCH  | `/api/orders/:id/status`          | Update an order's status                     |

### Product Filtering Query Parameters

`GET /api/products?category=<id>&minPrice=<n>&maxPrice=<n>&inStock=true&search=<text>`

## Testing with Postman

Import `ecommerce-api.postman_collection.json` into Postman, set the `baseUrl`, `categoryId`, `productId`, and `orderId` collection variables, and test every endpoint before submission.

## Notes on the Checkout Flow

This project does not persist a separate `Cart` collection. The `items` array sent in the `POST /api/orders` request body represents the customer's cart at checkout time. The server re-validates that cart against live product stock, computes `totalPrice` itself (never trusting a client-supplied total), snapshots each item's `name` and `price` at time of purchase, and decrements product stock accordingly.
