# API Documentation

This document describes the API endpoints that the React Native app expects from the backend server running on `http://localhost:8080`.

## Base URL

- Development: `http://localhost:8080/api`
- Production: Configure in `services/api.ts`

## Endpoints

### Transactions

#### GET `/api/transactions`
Get all transactions.

**Response:**
```json
[
  {
    "id": "string",
    "type": "income" | "expense",
    "category": "food" | "salary" | "entertainment" | "transport" | "housing" | "health" | "education" | "shopping" | "other",
    "amount": 100.50,
    "currency": "USD" | "EUR" | "BRL" | "GBP" | "JPY",
    "amountInUSD": 100.50,
    "date": "2024-01-15",
    "description": "Optional description",
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  }
]
```

#### GET `/api/transactions/:id`
Get a specific transaction by ID.

**Response:**
```json
{
  "id": "string",
  "type": "income",
  "category": "salary",
  "amount": 1000.00,
  "currency": "USD",
  "amountInUSD": 1000.00,
  "date": "2024-01-15",
  "description": "Monthly salary",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

#### POST `/api/transactions`
Create a new transaction.

**Request Body:**
```json
{
  "type": "income" | "expense",
  "category": "food" | "salary" | "entertainment" | "transport" | "housing" | "health" | "education" | "shopping" | "other",
  "amount": 100.50,
  "currency": "USD" | "EUR" | "BRL" | "GBP" | "JPY",
  "date": "2024-01-15",
  "description": "Optional description"
}
```

**Note:** The `amountInUSD` field **must** be calculated by the backend. The frontend sends only the original amount and currency. The backend should:
1. Check if the currency is USD - if so, `amountInUSD` equals `amount`
2. If currency is not USD, call an exchange rate API (e.g., https://exchangerate.host/) to convert to USD
3. Store both the original amount/currency and the USD equivalent

**Response:**
```json
{
  "id": "string",
  "type": "income",
  "category": "salary",
  "amount": 1000.00,
  "currency": "USD",
  "amountInUSD": 1000.00,
  "date": "2024-01-15",
  "description": "Monthly salary",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-15T10:00:00Z"
}
```

#### PUT `/api/transactions/:id`
Update an existing transaction.

**Request Body:**
```json
{
  "type": "expense",
  "category": "food",
  "amount": 50.00,
  "currency": "EUR",
  "date": "2024-01-16",
  "description": "Updated description"
}
```

All fields are optional. If `amount` or `currency` is updated, `amountInUSD` **must** be recalculated by the backend using the same exchange rate API.

**Response:**
```json
{
  "id": "string",
  "type": "expense",
  "category": "food",
  "amount": 50.00,
  "currency": "EUR",
  "amountInUSD": 54.50,
  "date": "2024-01-16",
  "description": "Updated description",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-16T10:00:00Z"
}
```

#### DELETE `/api/transactions/:id`
Delete a transaction.

**Response:** 204 No Content

---

### Budgets

#### GET `/api/budgets`
Get all budgets.

**Query Parameters (optional):**
- `month`: number (1-12)
- `year`: number

**Example:** `/api/budgets?month=6&year=2024`

**Response:**
```json
[
  {
    "id": "string",
    "category": "food",
    "amount": 1000.00,
    "currency": "USD",
    "month": 6,
    "year": 2024,
    "createdAt": "2024-05-15T10:00:00Z",
    "updatedAt": "2024-05-15T10:00:00Z"
  }
]
```

#### GET `/api/budgets/:id`
Get a specific budget by ID.

**Response:**
```json
{
  "id": "string",
  "category": "food",
  "amount": 1000.00,
  "currency": "USD",
  "month": 6,
  "year": 2024,
  "createdAt": "2024-05-15T10:00:00Z",
  "updatedAt": "2024-05-15T10:00:00Z"
}
```

#### POST `/api/budgets`
Create a new budget.

**Request Body:**
```json
{
  "category": "food",
  "amount": 1000.00,
  "currency": "USD",
  "month": 6,
  "year": 2024
}
```

**Response:**
```json
{
  "id": "string",
  "category": "food",
  "amount": 1000.00,
  "currency": "USD",
  "month": 6,
  "year": 2024,
  "createdAt": "2024-05-15T10:00:00Z",
  "updatedAt": "2024-05-15T10:00:00Z"
}
```

#### PUT `/api/budgets/:id`
Update an existing budget.

**Request Body:**
```json
{
  "amount": 1200.00,
  "currency": "USD",
  "month": 7,
  "year": 2024
}
```

All fields are optional.

**Response:**
```json
{
  "id": "string",
  "category": "food",
  "amount": 1200.00,
  "currency": "USD",
  "month": 7,
  "year": 2024,
  "createdAt": "2024-05-15T10:00:00Z",
  "updatedAt": "2024-07-15T10:00:00Z"
}
```

#### DELETE `/api/budgets/:id`
Delete a budget.

**Response:** 204 No Content

---

### Monthly Summary

#### GET `/api/summary`
Get monthly summary with income, expenses, balance, and category budget status.

**Query Parameters:**
- `month`: number (1-12) - required
- `year`: number - required

**Example:** `/api/summary?month=6&year=2024`

**Response:**
```json
{
  "month": 6,
  "year": 2024,
  "totalIncome": 5000.00,
  "totalExpenses": 3500.00,
  "balance": 1500.00,
  "categoryBudgets": [
    {
      "category": "food",
      "budgetAmount": 1000.00,
      "spentAmount": 850.00,
      "remainingAmount": 150.00,
      "isExceeded": false
    },
    {
      "category": "entertainment",
      "budgetAmount": 500.00,
      "spentAmount": 600.00,
      "remainingAmount": -100.00,
      "isExceeded": true
    }
  ]
}
```

**Note:** The summary should:
- Calculate total income from all transactions with `type: "income"` for the specified month/year
- Calculate total expenses from all transactions with `type: "expense"` for the specified month/year
- Calculate balance as `totalIncome - totalExpenses`
- For each budget in the specified month/year, calculate:
  - `spentAmount`: Sum of all expenses in that category for the month (converted to the budget's currency)
  - `remainingAmount`: `budgetAmount - spentAmount`
  - `isExceeded`: `true` if `remainingAmount < 0`

---

## Error Responses

All endpoints should return appropriate HTTP status codes:

- `200 OK`: Successful GET, PUT requests
- `201 Created`: Successful POST requests
- `204 No Content`: Successful DELETE requests
- `400 Bad Request`: Invalid request data
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

Error response format:
```json
{
  "message": "Error description"
}
```

---

## Data Types

### TransactionType
- `"income"`
- `"expense"`

### Category
- `"food"`
- `"salary"`
- `"entertainment"`
- `"transport"`
- `"housing"`
- `"health"`
- `"education"`
- `"shopping"`
- `"other"`

### Currency
- `"USD"`
- `"EUR"`
- `"BRL"`
- `"GBP"`
- `"JPY"`

---

## Notes for Backend Implementation

1. **Currency Conversion (REQUIRED)**: When creating or updating transactions, if the currency is not USD, you **must** convert the amount to USD using an exchange rate API (e.g., https://exchangerate.host/). Store the converted amount in `amountInUSD`. The frontend does NOT send `amountInUSD` - this is entirely the backend's responsibility.

2. **Date Format**: All dates should be in ISO 8601 format (YYYY-MM-DD for dates, YYYY-MM-DDTHH:mm:ssZ for timestamps).

3. **ID Generation**: Use UUIDs or any unique identifier format for IDs.

4. **CORS**: Make sure to enable CORS for `http://localhost:8080` and your mobile app's origin.

5. **Data Persistence**: You can use any database (SQLite, PostgreSQL, MongoDB, etc.) or even in-memory storage for development.

