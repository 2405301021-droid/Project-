# Masala Tapri — Full-Stack Web Application

**"Chai, brewed the slow way."**

Masala Tapri is a full-stack web application for an artisanal neighborhood chai shop, built with **React + Vite + Tailwind CSS + React Router** on the frontend and **Node.js + Express + MongoDB (Mongoose)** on the backend.

## Tech Stack

- **Frontend:** React 18, Vite, React Router v6, Tailwind CSS v3
- **Backend:** Node.js, Express, Mongoose, CORS, Helmet, dotenv
- **Database:** MongoDB (Atlas or local)

## Project Structure

```text
.
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # Mongoose connection & auto-seed check
│   │   │   └── env.js             # Environment variable loader
│   │   ├── controllers/
│   │   │   ├── contactController.js
│   │   │   ├── menuController.js
│   │   │   ├── orderController.js
│   │   │   └── testimonialController.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js    # Centralized API error & 404 handling
│   │   ├── models/
│   │   │   ├── ContactMessage.js
│   │   │   ├── MenuItem.js
│   │   │   ├── OrderEnquiry.js
│   │   │   └── Testimonial.js
│   │   ├── routes/
│   │   │   ├── contactRoutes.js
│   │   │   ├── menuRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   └── testimonialRoutes.js
│   │   ├── seed/
│   │   │   ├── runSeed.js         # CLI seed runner
│   │   │   └── seedData.js        # Sample menu items & testimonials
│   │   ├── app.js                 # Express app, CORS, /api/health, routes
│   │   └── server.js              # HTTP server entry point
│   └── package.json
├── public/
│   ├── _redirects                 # Cloudflare Pages SPA fallback for React Router
│   └── images/                    # Brand logo & vector illustrations
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Layout.jsx
│   │   └── OrderTrayDrawer.jsx    # Interactive custom order enquiry tray
│   ├── context/
│   │   └── OrderContext.jsx
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── MenuPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── services/
│   │   └── api.js                 # API client using VITE_API_URL
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env                           # Local environment variables (gitignored)
├── .env.example                   # Environment variable template
├── .gitignore
├── DEPLOYMENT.md                  # Cloudflare Pages + Render deployment guide
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Features

- **Home (`/`):** Hero banner with custom cutting-chai glass graphic, live-fetched popular menu items, 4-step slow-brew process, customer reviews from MongoDB, live open/closed hours status, and catering CTA.
- **Menu (`/menu`):** Category filtering (`All`, `Chai`, `Cold drinks`, `Snacks`), skeleton loading state, friendly error state with retry, empty state, and interactive `+` buttons to build a Custom Order Enquiry.
- **Custom Order Tray:** Slide-over drawer accessible from the header icon or menu toast, supporting quantity edits, the ₹5 "bring your own flask" discount, and live submission to `POST /api/orders`.
- **About (`/about`):** Origin story with kulhad illustration, 2018–Today timeline, craft principles, and team roster.
- **Contact (`/contact`):** Validated contact form connected to `POST /api/contact` with loading, field validation, success, and server error states, plus stall location details, stylized street map, and interactive FAQ accordion.
- **404 Route (`*`):** Branded fallback page for unknown URLs.

## Local Setup

### 1. Configure Environment Variables

Open `.env` at the project root and paste your MongoDB connection string into `MONGODB_URI`:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/masala-tapri?retryWrites=true&w=majority
PORT=5000
FRONTEND_URL=http://localhost:5173
VITE_API_URL=http://localhost:5000
```

### 2. Install Dependencies

Install frontend dependencies (from project root) and backend dependencies (from `/backend`):

```bash
npm install
cd backend
npm install
```

### 3. Seed the Database (Optional — also auto-seeds if empty)

The backend automatically seeds the 13 menu items and 3 testimonials on startup if the collections are empty. To seed or reset manually:

```bash
cd backend
npm run seed          # Upsert seed data
npm run seed -- --reset  # Clear and re-seed menu & testimonials
```

### 4. Run Locally

Open two terminals:

**Terminal 1 — Backend API (`http://localhost:5000`):**

```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend Vite App (`http://localhost:5173`):**

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health & MongoDB connection check |
| `GET` | `/api/menu` | List menu items (supports `?category=chai\|cold\|snacks`, `?featured=true`, `?search=...`) |
| `GET` | `/api/menu/:id` | Get a single menu item by ID |
| `GET` | `/api/testimonials` | List customer testimonials |
| `POST` | `/api/contact` | Submit a contact message (`name`, `email`, `topic`, `message`) |
| `GET` | `/api/contact` | List recent contact messages |
| `POST` | `/api/orders` | Submit a custom order enquiry (`customerName`, `customerPhone`, `items`, etc.) |

## Production Build

To build the frontend bundle into `dist/`:

```bash
npm run build
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step instructions to deploy the frontend to Cloudflare Pages and the backend to Render.
