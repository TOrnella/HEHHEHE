# Stock Management System (SMS) - System Analysis

## 1. Problem Definition

StockHub Ltd, based in Kigali City, Rwanda, operates wholesale and retail product distribution using a fully manual, paper-based system. The store manager manually records product details, warehouse information, and stock movement transactions on paper ledgers.

**Why the problem exists:** The company has not adopted digital tools for inventory management. All records are kept in physical notebooks and filing cabinets, with no centralized database.

**Negative impacts of the current system:**
- Slow manual data entry and retrieval
- High risk of human error in recording stock quantities
- Difficulty tracking stock availability across warehouses
- No real-time visibility into inventory levels
- Time-consuming and inaccurate report generation
- Prone to data loss through misplaced or damaged records
- Inefficient stock movement tracking leads to overstocking or stockouts

## 2. Proposed Solution

A web-based Stock Management System (SMS) that digitizes the entire stock management workflow.

**How it solves the problem:**
- Digital recording of products, warehouses, and transactions
- Automated stock level calculations and updates
- Real-time visibility into inventory across all warehouses
- Instant report generation with accurate data

**Advantages:**
- Faster data entry and retrieval
- Elimination of manual calculation errors
- Real-time stock monitoring
- Automated report generation
- Centralized, secure data storage
- Multi-user access with role-based permissions

**User interaction:**
- Store manager logs into the system via secure authentication
- Records products with all specified details
- Registers warehouses with location information
- Records stock-in and stock-out transactions
- Views dashboard with key metrics and summaries
- Generates inventory reports on demand

## 3. Functional Requirements

- User registration and authentication (JWT-based)
- Password reset via security question/answer
- CRUD operations for Products
- CRUD operations for Warehouses
- CRUD operations for Stock Transactions (Stock In / Stock Out)
- Dashboard with statistics and summaries
- Report generation (Inventory, Stock Movement, Product Reports)
- Product search and filtering
- Pagination on all list views
- Form validation (client and server side)
- Role-based access (Admin, Manager)

## 4. Non-Functional Requirements

- **Security:** JWT authentication, bcrypt password hashing, protected routes, input sanitization
- **Responsiveness:** Mobile-first design, works on all screen sizes
- **Scalability:** MongoDB schemas designed for growth, RESTful API
- **Performance:** Pagination, indexed queries, efficient data loading
- **Data validation:** Both client-side and server-side validation
- **Error handling:** Consistent error responses, user-friendly messages
- **UI/UX:** Clean, professional interface with consistent color palette
- **Maintainability:** MVC architecture, clean folder separation, reusable code

## 5. System Users

| Role | Responsibilities |
|------|-----------------|
| Admin | Full system access, manage users, view all records, generate reports |
| Store Manager | Record products, manage warehouses, record transactions, generate reports |

## 6. Required Technologies

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript runtime for backend server |
| Express.js | Web framework for building RESTful API |
| MongoDB | NoSQL database for flexible document storage |
| Mongoose | ODM for MongoDB schema modeling and validation |
| JWT | Secure token-based authentication |
| bcryptjs | Password hashing and security |
| React + Vite | Modern frontend framework with fast build tool |
| Tailwind CSS | Utility-first CSS framework for responsive UI |
| Axios | HTTP client for API requests |
| React Router DOM | Client-side routing |

## 7. Business Rules

- Product code must be unique across the system
- Warehouse code must be unique
- Stock quantity cannot be negative
- Stock-out transactions cannot exceed available stock quantity
- Transaction type must be either "STOCK_IN" or "STOCK_OUT"
- A transaction must reference both a product and a warehouse
- User must be authenticated to access any system feature
- Passwords must be at least 8 characters with mixed case and numbers
- Phone numbers must follow Rwanda format (078/079/072/073 XXXXXXX)

## 8. Assumptions & Constraints

- The system operates in Kigali, Rwanda, with Rwanda phone formats
- A single store manager acts as the primary user; Admin role for oversight
- The system is web-based, requiring internet access
- Initial deployment is on a single server
- Data backup is handled at the database level
