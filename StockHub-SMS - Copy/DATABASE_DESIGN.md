# Database Design - Stock Management System

## Entity Relationship Diagram (ERD)

```
┌─────────────────────────────────────────────┐
│                   USER                       │
├─────────────────────────────────────────────┤
│ PK  userId (ObjectId)                       │
│     fullName (String)                       │
│     email (String) UNIQUE                   │
│     password (String, hashed)               │
│     phone (String)                          │
│     securityQuestion (String)               │
│     securityAnswer (String, hashed)         │
│     role (String: "admin" | "manager")      │
│     createdAt (Date)                        │
└──────────────────┬──────────────────────────┘
                   │ 1
                   │
                   │ (records)
                   │
┌──────────────────▼──────────────────────────┐
│           STOCK_TRANSACTION                  │
├─────────────────────────────────────────────┤
│ PK  transactionId (ObjectId)                │
│     transactionDate (Date)                  │
│     quantityMoved (Number)                  │
│     transactionType (String: IN/OUT)        │
│ FK  productCode (String)                    │
│ FK  warehouseCode (String)                  │
│ FK  userId (ObjectId)                       │
└──────────────────┬──────────────────────────┘
                   │
     ┌─────────────┴─────────────┐
     │                           │
     │ M                         │ M
     │                           │
┌────▼──────────┐        ┌──────▼────────────┐
│   PRODUCT      │        │   WAREHOUSE        │
├────────────────┤        ├────────────────────┤
│ PK productCode │        │ PK warehouseCode   │
│    (String)    │        │    (String)        │
│ productName    │        │ warehouseName      │
│ category       │        │ warehouseLocation  │
│ quantityInStock│        │ createdAt          │
│ unitPrice      │        └────────────────────┘
│ supplierName   │
│ dateReceived   │
│ createdAt      │
└────────────────┘
```

## Entity Descriptions

### 1. User
Stores system user accounts for authentication and authorization.

| Attribute | Data Type | Constraints | Description |
|-----------|-----------|-------------|-------------|
| _id | ObjectId | Primary Key | Auto-generated MongoDB ID |
| fullName | String | Required, min 3 chars | User's full name |
| email | String | Required, unique, valid email | Login credential |
| password | String | Required, min 8 chars | Hashed with bcrypt |
| phone | String | Required, Rwanda format | Contact number |
| securityQuestion | String | Required | For password reset |
| securityAnswer | String | Required, hashed | Answer to security question |
| role | String | Required, enum: admin/manager | Access level |
| createdAt | Date | Auto | Account creation timestamp |

### 2. Product
Stores product inventory information.

| Attribute | Data Type | Constraints | Description |
|-----------|-----------|-------------|-------------|
| productCode | String | Primary Key, unique | Unique product identifier |
| productName | String | Required, min 2 chars | Name of the product |
| category | String | Required | Product category |
| quantityInStock | Number | Required, min 0 | Current stock quantity |
| unitPrice | Number | Required, min 0 | Price per unit |
| supplierName | String | Required | Name of supplier |
| dateReceived | Date | Required | Date product was received |
| createdAt | Date | Auto | Record creation timestamp |

### 3. Warehouse
Stores warehouse/facility information.

| Attribute | Data Type | Constraints | Description |
|-----------|-----------|-------------|-------------|
| warehouseCode | String | Primary Key, unique | Unique warehouse identifier |
| warehouseName | String | Required | Name of the warehouse |
| warehouseLocation | String | Required | Physical location |
| createdAt | Date | Auto | Record creation timestamp |

### 4. StockTransaction
Records all stock movement activities (stock in/stock out).

| Attribute | Data Type | Constraints | Description |
|-----------|-----------|-------------|-------------|
| _id | ObjectId | Primary Key | Auto-generated MongoDB ID |
| transactionDate | Date | Required, default: now | Date of transaction |
| quantityMoved | Number | Required, min 1 | Quantity moved |
| transactionType | String | Required, enum: STOCK_IN/STOCK_OUT | Type of movement |
| productCode | String | FK -> Product | Product involved |
| warehouseCode | String | FK -> Warehouse | Warehouse involved |
| userId | ObjectId | FK -> User | Who recorded the transaction |
| createdAt | Date | Auto | Record creation timestamp |

## Relationship Explanations

1. **User → StockTransaction (One-to-Many):** A user can record many stock transactions, but each transaction is recorded by one user.

2. **Product → StockTransaction (One-to-Many):** A product can be involved in many transactions (stock in/out), but each transaction involves exactly one product.

3. **Warehouse → StockTransaction (One-to-Many):** A warehouse can have many stock transactions, but each transaction occurs at exactly one warehouse.

## Database Normalization

The database is in **Third Normal Form (3NF)** :

- **1NF:** All attributes contain atomic values. No repeating groups. Each entity has a primary key.

- **2NF:** All non-key attributes are fully functionally dependent on the primary key. 
  - Product attributes depend only on productCode
  - Warehouse attributes depend only on warehouseCode
  - StockTransaction attributes depend only on transactionId

- **3NF:** No transitive dependencies. All non-key attributes depend only on the primary key, not on other non-key attributes.
  - Product: productName, category, etc. depend only on productCode
  - StockTransaction uses foreign keys (productCode, warehouseCode, userId) to reference other entities
