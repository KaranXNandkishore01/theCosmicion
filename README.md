# COSMICION (Pipariya) — Sketch Art Gallery & Commission Portfolio (MERN)

A full-stack **Sketch Art Gallery & Customised Commission Portfolio** built with **MongoDB, Express.js, React (Vite), Node.js, Tailwind CSS, and Framer Motion** in a bold **Red, Black, White & Grey** editorial aesthetic with **Indian English** copy and `₹` (INR) pricing.

## Project Structure
- `/client` — React (Vite), Tailwind CSS, Framer Motion (scroll progress, parallax, sliding showcase & marquee), React Router v6, Lucide React, Axios
- `/server` — Node.js, Express.js, Mongoose, JWT (`bcryptjs`), Multer (+ optional Cloudinary), Razorpay/Stripe-ready checkout

## Quick Start

### 1. Backend Setup (`/server`)
```bash
cd server
cp .env.example .env
npm install
npm run seed   # Seeds 6 artworks, sample commissions/orders, and admin/collector users
npm run dev    # Starts API at http://localhost:5001
```

### 2. Frontend Setup (`/client`)
```bash
cd client
cp .env.example .env
npm install
npm run dev    # Starts Vite app at http://localhost:5173
```

## Demo Credentials
- **Artist/Admin (`/admin`):** `artist@themistos.art` / `AtelierAdmin2026!`
- **Collector Tracking (`/track`):** Commission `COM-A1B2C3` (`vikram.rao@example.in`) or Order `ORD-9012AB` (`aarav@collector.in`)
