
# E-commerce & Inventory Management Platform
# REST API Contract — Version 1.0

Base URL: http://localhost:5000/api

## 1. Authentication APIs — Aryan

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /auth/register | Register customer | Public |
| POST | /auth/login | Login | Public |
| GET | /auth/me | Get logged-in user | Authenticated |
| POST | /auth/logout | Logout | Authenticated |

## 2. Product APIs — Ayush

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /products | Get all products | Public |
| GET | /products/:id | Get product details | Public |
| POST | /products | Create product | Admin |
| PATCH | /products/:id | Update product | Admin |
| DELETE | /products/:id | Delete product | Admin |
| GET | /categories | Get categories | Public |
| POST | /categories | Create category | Admin |

## 3. Cart and Checkout APIs — Ayush

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /cart | Get customer cart | Customer |
| POST | /cart/items | Add item | Customer |
| PATCH | /cart/items/:id | Update quantity | Customer |
| DELETE | /cart/items/:id | Remove item | Customer |
| POST | /checkout | Create order from cart | Customer |

## 4. Inventory APIs — Abhishek

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /inventory | Get inventory | Admin |
| GET | /inventory/low-stock | Get low-stock products | Admin |
| PATCH | /inventory/:productId/stock | Adjust stock | Admin |
| GET | /inventory/movements | Inventory movement history | Admin |

## 5. Order APIs — Ankur

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /orders | Get my orders | Customer |
| GET | /orders/:id | Get order details | Owner/Admin |
| GET | /admin/orders | Get all orders | Admin |
| PATCH | /admin/orders/:id/status | Update order status | Admin |
| POST | /orders/:id/cancel | Request cancellation | Customer |

## 6. Payment APIs — Aryan

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /payments/create | Create payment attempt | Customer |
| POST | /payments/verify | Verify payment | Customer |
| POST | /payments/webhook | Receive gateway events | Payment provider |

## 7. Coupon APIs — Ankur

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /coupons | Get available coupons | Public |
| POST | /coupons | Create coupon | Admin |
| PATCH | /coupons/:id | Update coupon | Admin |
| DELETE | /coupons/:id | Delete coupon | Admin |
| POST | /coupons/validate | Validate coupon | Customer |

## 8. Review APIs — Ankur

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /products/:id/reviews | Get product reviews | Public |
| POST | /products/:id/reviews | Add review | Customer |
| DELETE | /reviews/:id | Remove review | Owner/Admin |

## 9. Analytics APIs — Anurag

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /admin/analytics/overview | Dashboard summary | Admin |
| GET | /admin/analytics/sales | Sales analytics | Admin |
| GET | /admin/analytics/inventory | Inventory analytics | Admin |
| GET | /admin/analytics/orders | Order analytics | Admin |

## Standard Response Format

Success:

{
  "success": true,
  "message": "Operation successful",
  "data": {}
}

Error:

{
  "success": false,
  "message": "Something went wrong"
}

## Authentication Rules

- Use JWT Bearer tokens.
- Hash passwords using bcrypt.
- Enforce authorization on the backend.
- Customers can access only their own carts and orders.
- Admin operations require admin authorization.
- Payment confirmation must be verified server-side.

## API Development Rules

- Use consistent HTTP status codes.
- Validate request data on the server.
- Use pagination for product and order lists.
- Never trust prices sent by the frontend.
- Use database transactions for checkout and stock changes.
- Do not expose private payment or customer information.
