# Chapter & Chai — Online Book Store

A full-stack **MERN** online bookstore inspired by India's classic book lanes — pairing a warm, editorial storefront and tactile 3D book gallery with search, dynamic genre filtering, cart & checkout, JWT authentication, order tracking, and a seller/admin dashboard.

---

## Highlights & Features

- **Editorial Storefront & Hero:** Cozy dark-forest and parchment aesthetic featuring Hero, Value Props, Collections, About, Reader Testimonials, and Newsletter sections.
- **Redesigned Curated Shelves (`Bestselling Books`):**
  - **Editor's Spotlight** showcase banner highlighting top-rated/bestselling editions with a tilted 3D hardcover preview.
  - **Dynamic Genre Filter Rail** derived directly from the MongoDB catalog with live edition counts per genre.
  - **Sorting & View Switching:** Sort by *Featured*, *Price (Low/High)*, or *Title (A–Z)*, and switch seamlessly between the **Borderless 3D Gallery Grid** and the **Editorial Index List** view.
  - **Tactile 3D Book Cards:** True `2:3` book proportions with spine crease lighting, layered page edges, hover lift shadows, honest rating/stock cues, inline `Add → Added ✓` feedback, and genre-toned typographic hardcover fallbacks when a cover image is unavailable.
- **Ambient Winter Snowfall:** Smooth 60fps HTML5 `<canvas>` snowfall overlay (`Snowfall.jsx`) visible across both dark and light sections, non-blocking (`pointer-events-none`), and respectful of `prefers-reduced-motion`.
- **Book Details Modal:** Rich edition overview with full synopsis, author, genre, pricing, stock status, and direct add-to-tote action.
- **Shopping Cart & Checkout:** Persistent cart state, quantity controls, and parcel checkout workflow.
- **Authentication & User Profiles:** Registration, sign-in, JWT authentication, profile updates, and password reset support.
- **Order Tracking:** Customer order history and real-time fulfillment statuses.
- **Seller / Admin Dashboard:** Dedicated seller login and dashboard for creating/editing/deleting books, monitoring inventory, and updating order statuses.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** (`Client/bookstore`) | React 19, Tailwind CSS v3, React Router, React Hot Toast, Create React App |
| **Backend** (`Server`) | Node.js, Express 5, MongoDB & Mongoose, `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv` |
| **Typography** | Playfair Display, Cormorant Garamond, Plus Jakarta Sans, Caveat |
| **Hosting Config** | Vercel (`vercel.json`) & Render (`render.yaml`) |

---

## Project Structure

```text
chapter-and-chai/
├── Client/
│   └── bookstore/                  # React frontend (CRA + Tailwind CSS)
│       ├── public/                 # Static assets & Google Fonts (index.html)
│       ├── src/
│       │   ├── Assets/             # Storefront imagery & branding
│       │   ├── Components/
│       │   │   ├── auth/           # Login, Register, Profile, SellerLogin
│       │   │   ├── cart/           # CartPage, CartItem, Checkout
│       │   │   ├── common/         # Navbar, Footer, Logo, Loader, Snowfall
│       │   │   ├── home/           # Hero, ValueProps, Collections, About, Testimonials, Newsletter
│       │   │   └── product/        # BookList (Catalog + Spotlight + Filters), BookCard, BookDetails
│       │   ├── Context/            # AuthContext & CartContext
│       │   ├── Pages/              # Home, Orders, AdminDashboard
│       │   └── Services/           # API service wrappers
│       └── vercel.json             # Vercel configuration
├── Server/                         # Express REST API & Mongoose models
│   ├── Config/                     # Database connection helper
│   ├── Controllers/                # auth, book, cart, order controllers
│   ├── Middleware/                 # auth, admin, error-handling middleware
│   ├── Models/                     # Mongoose schemas (User, Book, Cart, Order)
│   ├── Routes/                     # Express route definitions
│   ├── Utils/                      # JWT token generator
│   ├── seedAdmin.js                # Demo admin seed script
│   ├── .env.example                # Environment variable template
│   └── server.js                   # Express server entry point
├── Tests/                          # Backend, frontend, and integration tests
└── render.yaml                     # Render deployment blueprint
```

---

## Getting Started (Local Development)

### Prerequisites

- **Node.js** (v18+ recommended) and npm
- A **MongoDB** instance (MongoDB Atlas cluster or local MongoDB Community Server)

### 1. Clone the repository

```bash
git clone https://github.com/Subha12125/chapter-and-chai.git
cd chapter-and-chai
```

### 2. Backend Setup (`Server`)

```bash
cd Server
npm install
```

Create a `.env` file inside `Server/` (see [`Server/.env.example`](Server/.env.example)):

```env
PORT=5050
MONGO_DB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/online-bookstore
JWT_SECRET=your_secure_jwt_secret
```

> **Tip:** Make sure your Atlas URI includes the database name (e.g. `/online-bookstore`) after `.net/`. Otherwise MongoDB connects to the default `test` database.
> If using local MongoDB, set `MONGO_DB_URI=mongodb://127.0.0.1:27017/online-bookstore`.
> Note that `Server/server.js` falls back to port `5006` if `PORT` is unset, so keep `PORT=5050` to match the frontend `.env`.

Start the API server:

```bash
npm start
```

The backend runs on `http://localhost:5050`.

*(Optional)* Seed a demo admin account:

```bash
node seedAdmin.js
```

### 3. Frontend Setup (`Client/bookstore`)

In a second terminal from the repository root:

```bash
cd Client/bookstore
npm install
```

Ensure `Client/bookstore/.env` points to your local API server:

```env
REACT_APP_API_URL=http://localhost:5050/api
BROWSER=none
```

Start the React development server:

```bash
npm start
```

Open `http://localhost:3000` in your browser.

---

## API Endpoints Overview

Base URL: `/api`

| Resource | Endpoints |
| --- | --- |
| **Auth** (`/api/auth`) | `POST /register`, `POST /login`, `POST /forgot-password`, `POST /reset-password/:token`, `GET /profile`, `PUT /profile`, `GET /users` *(Admin)*, `DELETE /users/:id` *(Admin)* |
| **Books** (`/api/books`) | `GET /`, `POST /` *(Admin)*, `PUT /:id` *(Admin)*, `DELETE /:id` *(Admin)* |
| **Cart** (`/api/cart`) | `GET /` *(Auth)*, `POST /` *(Auth)*, `DELETE /:bookId` *(Auth)* |
| **Orders** (`/api/orders`) | `POST /` *(Auth)*, `GET /my-orders` *(Auth)*, `GET /admin/all` *(Admin)*, `PUT /admin/status/:id` *(Admin)* |

---

## Environment & Security Notes

- `Server/.env` and `Server/*.log` are excluded via `.gitignore` — never commit credentials or JWT secrets.
- Always use a strong `JWT_SECRET` and dedicated MongoDB database password in production.

---

## License

ISC
