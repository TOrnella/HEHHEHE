# StockHub SMS - Stock Management System

A full-stack web application for StockHub Ltd, Kigali, Rwanda, designed to digitize and automate stock management, inventory tracking, and reporting.

## Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs
**Frontend:** React + Vite, Tailwind CSS, Axios, React Router DOM, Lucide React Icons

## Project Structure

```
StockHub-SMS/
  SYSTEM_ANALYSIS.md
  DATABASE_DESIGN.md
  backend/
    config/db.js
    controllers/ (auth, product, warehouse, stockTransaction, dashboard, report)
    middleware/ (auth, error, validation)
    models/ (User, Product, Warehouse, StockTransaction)
    routes/ (auth, product, warehouse, stockTransaction, dashboard, report)
    server.js
    package.json
    .env.example
  frontend/
    src/
      api/ (client, auth, products, warehouses, transactions, dashboard, reports)
      components/layout/ (Navbar, Footer)
      components/common/ (Modal, ConfirmModal, Pagination, StatCard)
      context/AuthContext.jsx
      pages/ (Landing, Login, Register, ForgotPassword, ResetPassword, Dashboard, Products, Warehouses, Transactions, Reports)
      App.jsx, main.jsx, index.css
    package.json, vite.config.js, tailwind.config.js, postcss.config.js, index.html
```

## Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas connection)

### Backend Setup
```bash
cd backend
cp .env.example .env   # Edit .env with your MongoDB URI and JWT secret
npm install
npm run dev            # Starts on http://localhost:5000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev            # Starts on http://localhost:3000
```

The frontend proxies `/api` requests to the backend automatically.

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Get profile (protected) |
| POST | /api/auth/forgot-password | Get security question |
| POST | /api/auth/verify-security | Verify security answer |
| POST | /api/auth/reset-password | Reset password |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | List products (paginated, searchable) |
| GET | /api/products/:code | Get single product |
| POST | /api/products | Create product |
| PUT | /api/products/:code | Update product |
| DELETE | /api/products/:code | Delete product |
| GET | /api/products/categories | List categories |

### Warehouses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/warehouses | List warehouses (paginated) |
| GET | /api/warehouses/all | List all warehouses |
| GET | /api/warehouses/:code | Get single warehouse |
| POST | /api/warehouses | Create warehouse |
| PUT | /api/warehouses/:code | Update warehouse |
| DELETE | /api/warehouses/:code | Delete warehouse |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/transactions | List transactions (paginated, filterable) |
| GET | /api/transactions/:id | Get single transaction |
| POST | /api/transactions | Create transaction (auto-updates stock) |
| DELETE | /api/transactions/:id | Delete transaction (reverses stock) |

### Dashboard & Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/dashboard | Dashboard statistics |
| GET | /api/reports/inventory | Full inventory report |
| GET | /api/reports/stock-movement | Stock movement report (date filterable) |

## Color Palette
- ink: #1a1a1a, graphite: #3a3633, rust: #b85c3a
- rustLight: rgba(184,92,58,0.35), ember: #d97a4a
- peach: #f5d4b8, cream: #fdf6ee

## Key Features
- JWT authentication with security question password reset
- CRUD operations for products, warehouses, and transactions
- Automatic stock level updates on transactions
- Stock-out validation (prevents exceeding available stock)
- Dashboard with statistics and recent activity
- Printable reports with professional formatting
- Pagination, search, and filtering on all list views
- Rwanda phone format validation
- Responsive mobile-first design
- Confirmation modals for destructive actions
