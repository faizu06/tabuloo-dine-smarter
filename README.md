# Tabuloo — Dine Smarter With Us

A restaurant web app for browsing the menu, placing a food order and booking
a table in advance — built with React, with Firebase (Firestore) as the
backend for storing bookings and orders, and Razorpay for payments.

## Features
- Menu browsing with category filters (Starters, Main Course, Breads, Desserts, Beverages)
- Cart with quantity controls and live bill total (GST included)
- Table booking form with date, time slot, guests and seating preference
- Order and booking records saved to Cloud Firestore
- Razorpay checkout integration point for online payment
- Fully responsive UI, works without Firebase configured (demo mode with
  local sample menu) so the UI can be reviewed instantly

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React.js (Vite), CSS |
| Backend / Database | Firebase — Cloud Firestore |
| Payments | Razorpay |
| Runtime | Node.js (tooling / future API layer) |

## Project Structure
```
tabuloo-dine-smarter/
├── src/
│   ├── components/   Navbar, MenuCard, CartDrawer, BookingForm, ...
│   ├── data/         Sample menu data
│   ├── pages/        Home, Menu, BookTable, Checkout
│   ├── services/     Firebase setup + booking/order service layer
│   └── App.jsx       Page routing (state-based)
└── .env.example      Firebase / Razorpay keys template
```

## Getting Started
```bash
npm install
cp .env.example .env   # fill in your own Firebase + Razorpay keys
npm run dev
```
Open `http://localhost:5173`.

Without `.env` values the app runs in demo mode: the menu loads from local
sample data and bookings/orders are confirmed on screen without being saved.

### Firebase setup
1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Cloud Firestore**.
3. Register a Web App and copy its config values into `.env`
   (see `.env.example`). Never commit real keys — `.env` is git-ignored.
4. Bookings are written to the `bookings` collection and orders to `orders`.

### Razorpay
Add your Razorpay **Key ID** (public) as `VITE_RAZORPAY_KEY_ID` in `.env`.
The secret key must stay on a server and is never used in this frontend.

## Author
Shaik Faizan Hussain — [GitHub](https://github.com/faizu06)
