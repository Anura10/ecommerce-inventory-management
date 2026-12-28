
# System Architecture

## Project
E-commerce & Inventory Management Platform

## Frontend
React + Vite
- Customer storefront
- Product catalogue
- Shopping cart and checkout
- Customer orders
- Admin dashboard

## Backend
Node.js + Express
- REST API
- Authentication and authorization
- Product and cart services
- Payment processing
- Inventory and order management
- Analytics

## Database
PostgreSQL

## Main entities
- Users
- Products
- Categories
- Inventory
- Inventory movements
- Carts
- Cart items
- Orders
- Order items
- Payments
- Coupons
- Reviews

## Architecture Flow

React Frontend
      |
      v
Express REST API
      |
      v
Routes and Middleware
      |
      v
Controllers and Services
      |
      v
PostgreSQL Database

Payment Gateway Sandbox
      |
      v
Payment Verification API

## Security
- JWT authentication
- bcrypt password hashing
- Role-based authorization
- Server-side validation
- Secure payment verification
- Private file storage
- Environment variables for secrets
