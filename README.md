# Aarika — React Fashion Storefront

Aarika is a responsive, frontend-only fashion e-commerce Single Page Application (SPA) built with **React** and **React Router**. It provides a complete online shopping experience across Women, Men, Kids, New Arrivals, and Sale collections, along with search, wishlist, cart, user account management, and a simulated checkout flow with downloadable PDF receipts.

> **Note:** This is a frontend-only project with no connected backend server, database, or live payment gateway. User accounts, sessions, cart items, and wishlists are persisted locally in the browser using `localStorage` and `sessionStorage`.

---

## Tech Stack

- **React** (`19.3.1`) & **React DOM** (`19.3.1`)
- **React Router DOM** (`7.18.5`)
- **Create React App** (`react-scripts 5.0.1`)
- **JavaScript (ES6+)**, **HTML5 / JSX**, **CSS3**

---

## Features

- **Home & Category Pages:** Dedicated pages for Home (`/`), Women (`/women`), Men (`/men`), Kids (`/kids`), New Arrivals (`/new-arrivals`), and Sale (`/sales`), powered by reusable `ProductCard` components.
- **Search & Filtering:** Instant Navbar search modal (`SearchModal`) with live autocomplete and a full Search page (`/search`) featuring keyword matching, plural stemming, category chips, sorting, and URL query-parameter sync.
- **Cart & Wishlist:** User-specific cart and wishlist persisted in `localStorage`, supporting size selection, quantity updates, item removal, subtotal/discount calculation, and toast notifications.
- **Frontend Authentication & Route Protection:** Login (`/login`), Sign Up (`/signup`), and My Account (`/my-account`) with inline profile editing. Protected routes (`/cart`, `/wishlist`, `/my-account`, `/payment`) trigger a `LoginModal` when accessed without an active session.
- **Checkout & PDF Receipt:** Simulated payment page (`/payment`) supporting Card, UPI, Wallet, NetBanking, and Cash on Delivery validation, plus asynchronous client-side PDF receipt generation using JavaScript `Promise` and `async`/`await`.
- **Contact Page:** Interactive contact form (`/contact`) with controlled inputs and submission confirmation feedback.

---

## Folder Structure

```text
Aarika/
├── public/                 # Static HTML template, manifest, and public photos
├── src/
│   ├── components/         # Reusable UI (Navbar, Footer, ProductCard, SearchModal, LoginModal, ProtectedRoute)
│   ├── context/            # Global state (AuthContext, CartContext)
│   ├── css/                # Stylesheets
│   ├── data/               # Product catalog & search helper (products.js)
│   ├── pages/              # Route-level pages (Home, Women, Men, Kids, Search, Cart, Wishlist, Payment, etc.)
│   ├── App.js              # Root router & context providers
│   └── index.js            # Entry point
└── package.json
```

---

## Routes Overview

| Route | Component | Access |
|---|---|---|
| `/` | `Home` | Public |
| `/women`, `/men`, `/kids` | `Women`, `Men`, `Kids` | Public |
| `/new-arrivals`, `/sales` | `NewArrivals`, `Sales` | Public |
| `/search` | `Search` | Public |
| `/contact`, `/menu`, `/loading` | `Contact`, `Menu`, `LoadingPage` | Public |
| `/login`, `/signup` | `Login`, `SignUp` | Public (redirects to `/` if logged in) |
| `/cart`, `/wishlist`, `/my-account`, `/payment` | `Cart`, `Wishlist`, `MyAccount`, `Payment` | Protected (`ProtectedRoute`) |

---

## Browser Storage Keys

| Storage | Key | Purpose |
|---|---|---|
| `localStorage` | `aarika_users` | Stores registered user accounts |
| `localStorage` | `aarika_current_user` | Stores the currently signed-in user's email |
| `localStorage` | `aarika_cart_<email>` / `aarika_cart_guest` | Persists cart items per user |
| `localStorage` | `aarika_wishlist_<email>` / `aarika_wishlist_guest` | Persists wishlist items per user |
| `sessionStorage` | `aarika_checkout_allowed` | Guards direct access to `/payment` |

---

## Getting Started (Local Setup)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm start
   ```
   Opens the app at [http://localhost:3000](http://localhost:3000) with hot reloading enabled.

3. **Run tests:**
   ```bash
   npm test
   ```
   Launches the Create React App test runner in interactive watch mode.

4. **Build for production:**
   ```bash
   npm run build
   ```
   Bundles the app into the `build/` directory for deployment (e.g., Vercel).

---

## Quick Notes

- **Images:** Product image paths are normalized in `ProductCard`, `Cart`, `Wishlist`, `Search`, and `SearchModal` to load from `/photos/...`.
- **Checkout Flow:** Navigating from Cart to Payment sets `aarika_checkout_allowed` in `sessionStorage`; no real payment is processed, and generated receipts clearly state that no payment gateway is connected.
- **Protected Routes:** Cart, Wishlist, My Account, and Payment require a signed-in user in `AuthContext` (`localStorage` key `aarika_current_user`).
