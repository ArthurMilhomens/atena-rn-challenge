#  React Native Technical Challenge: Personal Finance Tracker App

## 🎯 Objective

Build a **React Native** mobile app that allows users to track their personal finances. The app should allow users to manage **income**, **expenses**, and **monthly budgets**, and give a clear overview of their financial balance.

---

## 📚 User Stories

### 1. Register a Transaction

As a user, I want to register an **income** or **expense**, so I can track my financial movements.

Each transaction must include:
- `type`: `"income"` or `"expense"`
- `category`: e.g., `"food"`, `"salary"`, `"entertainment"`
- `amount`: number
- `currency`: e.g., `"USD"`, `"EUR"`, `"BRL"`
- `date`: use a date picker
- `description`: optional

### 2. Define Monthly Budgets

As a user, I want to define **monthly budgets** per category.

Example:
- `"food"` → `$1000` for June

### 3. View Monthly Summary

As a user, I want to see a **monthly summary** that includes:
- Total income and expenses
- Remaining budget per category
- Alerts if any category has exceeded the budget

---

## 🌍 External API Integration

When registering a transaction in a currency different from the base currency (assume `USD`), the app must:

✅ **Call a public exchange rate API** to convert the amount to USD.

You may use one of the following APIs:
- https://exchangerate.host/
- https://open.er-api.com/
- https://currencyapi.com/

### Integration Requirements:
- Isolate the external API logic in a **dedicated service layer**.
- Implement proper **error handling** (e.g., retries, fallbacks).
- Handle loading and failure states gracefully in the UI.

---

## 📐 Architecture Guidelines

Your app must follow **clean architecture principles** and be modular. Organize your code using folders such as:

- `screens/`
- `components/`
- `services/`
- `contexts/` or `store/`
- `utils/`

You may use any of the following:
- Context API or Zustand for state management
- React Navigation for navigation
- Axios or Fetch for HTTP requests
- Expo or React Native CLI (your choice)

---

## ✅ Bonus Points

- Unit and/or integration tests using Jest and React Native Testing Library
- Offline support or local caching using AsyncStorage or SQLite
- TypeScript support
- Responsive layout and polished UI/UX
- E2E testing with Detox (optional)

---

## 📦 Delivery Instructions

1. Push your code to a **public GitHub repo**.
2. Include a `README.md` with:
   - Project overview
   - Setup instructions
   - Any relevant notes (e.g., limitations, improvements)
   - `.env.example` if using API keys

---

## 💡 What We'll Be Evaluating

- Code structure and readability
- Architectural decisions
- State management and data flow
- API integration quality
- UX polish and error handling
- Testing approach (if present)
- Communication and documentation

---

## 🚀 Project Overview

This is a React Native personal finance tracker app built with Expo Router, TypeScript, and Context API for state management. The app allows users to track income and expenses, manage monthly budgets, and view financial summaries.

### Features Implemented

✅ **Transaction Management**
- Create, read, update, and delete transactions
- Support for multiple currencies (USD, EUR, BRL, GBP, JPY)
- Automatic currency conversion to USD using exchange rate API
- Category-based organization

✅ **Budget Management**
- Create monthly budgets per category
- Track spending against budgets
- Visual indicators for exceeded budgets

✅ **Monthly Summary**
- Total income and expenses
- Balance calculation
- Category-wise budget status
- Alerts for exceeded budgets

✅ **Architecture**
- Clean architecture with separated concerns
- TypeScript for type safety
- Context API for state management
- Service layer for API calls
- Reusable components

---

## 📋 Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Backend API running on `http://localhost:8080` (see API_DOCUMENTATION.md)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Run on your preferred platform:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web browser
   - Scan QR code with Expo Go app on your device

### Backend API Setup

The app expects a backend API running on `http://localhost:8080`. See `API_DOCUMENTATION.md` for detailed API specifications.

**Important:** Make sure your backend API is running before using the app. The app will make requests to:
- `http://localhost:8080/api/transactions`
- `http://localhost:8080/api/budgets`
- `http://localhost:8080/api/summary`

For Android emulator, use `http://10.0.2.2:8080` instead of `localhost`.

---

## 📁 Project Structure

```
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── transactions.tsx
│   │   ├── budgets.tsx
│   │   └── summary.tsx
│   └── _layout.tsx        # Root layout with FinanceProvider
├── components/            # Reusable components
│   ├── TransactionCard.tsx
│   ├── BudgetCard.tsx
│   ├── TransactionForm.tsx
│   └── BudgetForm.tsx
├── contexts/              # State management
│   └── FinanceContext.tsx
├── services/              # API services
│   └── api.ts            # Local API service
├── types/                # TypeScript type definitions
│   └── index.ts
└── utils/                # Utility functions
    └── constants.ts
```

---

## 🔧 Configuration

### API Base URL

The API base URL is configured in `services/api.ts`:

```typescript
const API_BASE_URL = __DEV__ 
  ? 'http://localhost:8080/api' 
  : 'https://your-production-api.com/api';
```

For Android emulator, you may need to change `localhost` to `10.0.2.2`:
```typescript
const API_BASE_URL = __DEV__ 
  ? 'http://10.0.2.2:8080/api' 
  : 'https://your-production-api.com/api';
```

### Currency Conversion

Currency conversion is handled by the backend API. When creating or updating transactions, the backend should convert amounts to USD using an exchange rate API (e.g., https://exchangerate.host/).

---

## 📝 Notes

### Currency Conversion

- Currency conversion is handled entirely by the backend API
- The frontend sends transactions with the original amount and currency
- The backend converts amounts to USD and stores both values
- All summaries and reports use USD as the base currency

### State Management

- Uses React Context API for global state
- All API calls are centralized in the `FinanceContext`
- Automatic refresh of monthly summary when transactions or budgets change

### Error Handling

- Network errors are caught and displayed to the user
- Exchange rate API failures show user-friendly error messages
- Retry logic implemented for exchange rate API calls

### Limitations

- No offline support (requires active backend connection)
- No local caching (all data fetched from API)
- Date picker uses text input (could be improved with native date picker)
- No authentication/authorization implemented

### Future Improvements

- [ ] Add offline support with AsyncStorage or SQLite
- [ ] Implement authentication
- [ ] Add data export functionality
- [ ] Add charts and visualizations
- [ ] Implement push notifications for budget alerts
- [ ] Add unit and integration tests
- [ ] Improve date picker with native component
- [ ] Add transaction search and filtering
- [ ] Implement recurring transactions
- [ ] Add dark mode support

---

## 📚 API Documentation

See `API_DOCUMENTATION.md` for complete API endpoint specifications that the backend should implement.