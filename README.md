# 🏋️ FitZone — Gym Management System

A modern, full-stack Gym Management System built with **React + Node.js + MongoDB** — designed as a polished college project demo.

---

## 🚀 Tech Stack

| Layer       | Technology                               |
|-------------|------------------------------------------|
| Frontend    | React 18, Tailwind CSS, Framer Motion   |
| Backend     | Node.js, Express.js                      |
| Database    | MongoDB + Mongoose                       |
| Auth        | JWT (JSON Web Tokens) + bcryptjs        |
| Charts      | Recharts                                 |
| Icons       | Lucide React                             |
| Toasts      | React Hot Toast                          |

---

## 📁 Project Structure

```
gym-management/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── utils/           # Seeder script
│   ├── .env             # Environment variables
│   └── server.js        # Entry point
│
└── frontend/
    ├── public/
    └── src/
        ├── components/
        │   ├── common/  # Reusable UI components
        │   └── layout/  # Sidebar, Navbar
        ├── context/     # Auth context
        ├── pages/
        │   ├── admin/   # Admin dashboard pages
        │   ├── member/  # Member dashboard pages
        │   └── trainer/ # Trainer dashboard pages
        ├── utils/       # Axios config
        ├── App.js
        └── index.css
```

---

## ⚡ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

---

### 1. Clone / Extract Project

```bash
cd gym-management
```

---

### 2. Setup Backend

```bash
cd backend
npm install
```

Edit `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gymmanagement
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
```

Start MongoDB locally (if not running):
```bash
mongod
```

Seed the database with demo data:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

---

### 3. Setup Frontend

Open a new terminal:
```bash
cd frontend
npm install
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🔐 Demo Login Credentials

| Role    | Email                        | Password     |
|---------|------------------------------|--------------|
| Admin   | admin@fitzone.com            | admin123     |
| Trainer | rahul@fitzone.com            | trainer123   |
| Member  | aditya.kumar@gmail.com       | member123    |

> **Tip:** Use the quick login buttons on the login page for faster demo!

---

## 📱 Features Overview

### 🏠 Landing Page
- Hero section with animated elements
- Features, Trainers, Pricing, Testimonials sections
- Responsive navbar with mobile menu
- CTA buttons → Join Now / Explore

### 🔑 Authentication
- Register / Login with JWT
- Role-based routing (Admin / Trainer / Member)
- Password hashing with bcryptjs
- Persistent sessions via localStorage

### 👑 Admin Dashboard
- **Stats**: Total Members, Active, Revenue, Trainers
- **Charts**: Revenue & Member Growth (Recharts)
- **Members**: Add/Edit/Delete, search, filter, Export CSV
- **Trainers**: Add/Edit/Delete, assign members
- **Payments**: Record payments, view history, invoice cards
- **Attendance**: Mark daily attendance, date filter
- **Plans**: Create/Edit/Delete membership plans
- **Notifications**: Send global or targeted notifications

### 👤 Member Dashboard
- Profile with stats (weight, height, BMI)
- Membership status & renewal countdown
- Attendance percentage with gauge chart
- Workout schedule by day
- Diet plan (breakfast/lunch/dinner)
- Payment history with invoices
- Notification center

### 🏃 Trainer Dashboard
- Assigned member cards
- Mark attendance for members
- View member profiles and goals
- Notification feed

---

## 🗄️ Database Collections

| Collection      | Purpose                              |
|----------------|---------------------------------------|
| users          | All users (admin/trainer/member)      |
| members        | Member profiles, plans, schedules     |
| trainers       | Trainer profiles, assigned members    |
| memberships    | Subscription plans (Basic/Std/Premium)|
| payments       | Payment records with invoices         |
| attendance     | Daily check-in records                |
| notifications  | Global & user-specific alerts         |

---

## 🌐 API Endpoints

```
POST   /api/auth/register        - Register user
POST   /api/auth/login           - Login
GET    /api/auth/me              - Current user

GET    /api/members              - All members (Admin)
GET    /api/members/:id          - Single member
PUT    /api/members/:id          - Update member
DELETE /api/members/:id          - Delete member

GET    /api/trainers             - All trainers
PUT    /api/trainers/:id         - Update trainer
DELETE /api/trainers/:id         - Delete trainer

GET    /api/payments             - All payments
POST   /api/payments             - Record payment
GET    /api/payments/revenue     - Revenue stats

POST   /api/attendance           - Mark attendance
GET    /api/attendance           - Today's attendance
GET    /api/attendance/report/:memberId - Monthly report

GET    /api/memberships          - Get plans
POST   /api/memberships          - Create plan
PUT    /api/memberships/:id      - Update plan

GET    /api/notifications        - My notifications
POST   /api/notifications        - Send notification

GET    /api/dashboard/admin      - Admin stats + charts
```

---

## 🎨 Design Highlights

- **Dark Theme** — slate-950 base with indigo accents
- **Glassmorphism** — blurred card effects
- **Gradient Text** — indigo → violet → amber
- **Responsive** — works on mobile, tablet, desktop
- **Framer Motion** — smooth page animations
- **Custom Scrollbar** — styled for dark theme
- **Status Badges** — color-coded Active/Expired/Pending
- **Loading Skeletons** — shimmer effect while loading
- **Toast Notifications** — success/error feedback

---

## 🏫 Viva Tips

1. **Explain MVC Architecture** — Models (Mongoose), Views (React), Controllers (Express handlers)
2. **JWT Flow** — User logs in → server returns token → stored in localStorage → sent in headers
3. **Role-Based Access** — `authorize('admin')` middleware blocks other roles
4. **MongoDB Relationships** — `ref` and `populate()` for joining collections
5. **React Context** — AuthContext shares user state without prop drilling
6. **Recharts** — AreaChart for revenue, BarChart for members, RadialBar for attendance gauge

---

## 📝 Notes

- This is a demo project. Payment processing is simulated.
- Profile image upload uses Multer but is wired as a placeholder.
- Run `npm run seed` anytime to reset and repopulate data.
- JWT secret should be changed to a strong random string in production.

---

**Built with ❤️ for college project demo**
