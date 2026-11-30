# Block Health Support Portal

A full-stack medicine donation and distribution management platform for a block-level healthcare system in India. The app includes a public website, role-based dashboards, medicine donation workflows, request tracking, inventory management, multilingual support, and secure backend APIs.

## Tech stack

- Frontend: React + Vite + JavaScript + Tailwind CSS + React Router + Recharts + i18next
- Backend: Node.js + Express.js + JWT + bcrypt + Helmet + express-rate-limit
- Database: MongoDB + Mongoose

## Project structure

```text
block-medicine-management/
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── README.md
└── .gitignore
```

## Setup

### 1) Frontend

```bash
cd frontend
npm install
npm run dev -- --host 0.0.0.0
```

### 2) Backend

```bash
cd backend
npm install
cp .env.example .env
npm start
```

## Environment example

Backend `.env`:

```env
PORT=5000
JWT_SECRET=block-health-demo-secret
MONGODB_URI=mongodb://127.0.0.1:27017/block-health-support
```

## Running the application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/health

## Core features

- Public healthcare landing page with donation and request information
- Admin dashboard with stats and analytics
- Donor panel for medicine submissions
- Patient panel for request tracking
- Rest API routes for auth, donations, inventory, requests, and distribution
- Multilingual English/Hindi/Odia support
- Role-based protections and audit-oriented API design

## Notes

- MongoDB is supported through Mongoose, but the system is also designed to run in demo mode if a local database is not available.
- This project is structured to be extended module-by-module for production deployment, verification workflows, file uploads, PDF/Excel exports, and stricter production security.
