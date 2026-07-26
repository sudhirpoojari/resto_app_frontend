# 🍽️ Full-Stack MERN Restaurant Management System

A production-ready, real-time Restaurant Management Application built using the **MERN Stack** (MongoDB, Express, React, Node.js) with **Socket.io** and **Tailwind CSS**. 

The system automates the entire dining lifecycle: QR-based contactless ordering, live kitchen display queue with audio alerts, dish stock toggling, sales analytics, and a billing module with tax calculations and printable receipts.

---

## 🌟 Key Features

### 📲 1. Contactless QR Ordering (Customer)
* **Table-Specific Ordering:** Customers scan a table QR code (`/menu?table=3`) to view the digital menu.
* **Smart Cart:** Dynamic cart calculation with real-time stock availability checks.
* **Flexible Payment Options:** Choose between **Cash to Waiter** or scanning an **Online Payment QR Code**.

### 👨‍🍳 2. Kitchen Display System (Kitchen Staff)
* **Real-Time WebSockets:** Orders appear instantly on the kitchen board without refreshing.
* **Audio Alerts:** Plays notification chime when new orders arrive.
* **Order Status Pipeline:** Progress orders from `Pending` ➔ `Preparing` ➔ `Ready` ➔ `Served`.

### 📊 3. Admin Control Panel (Admin)
* **Menu Management:** Add new dishes with price, category, and description.
* **Live Availability Toggle:** Instantly mark dishes as *"Sold Out"* to hide them from the customer menu.
* **Financial Analytics:** Aggregate total revenue and paid orders filtered by **Day**, **Month**, or **Year**.

### 🧾 4. Billing & Checkout Module (Cashier/Admin)
* **Active Unpaid Queue:** View all served tables waiting for bill settlement.
* **Automated Calculators:** Configurable Tax/GST %, itemized discounts, and subtotal calculation.
* **Invoice Generation:** Assigns unique sequential invoice numbers (e.g., `INV-1001`).
* **Printable Receipts:** One-click receipt formatting for thermal bill printing (`window.print()`).

---

## 🛠️ Tech Stack

### Frontend
* **Core:** React 18 (Vite)
* **Styling:** Tailwind CSS
* **Icons & QR:** Lucide React, `qrcode.react`
* **Real-time Client:** `socket.io-client`
* **Routing & HTTP:** React Router DOM v6, Axios

### Backend
* **Runtime:** Node.js & Express.js
* **Database:** MongoDB & Mongoose ORM
* **Real-time Server:** `socket.io`
* **Security:** JSON Web Tokens (JWT) & `bcryptjs`

---

## 📁 Repository Structure

```text
restaurant-management-system/
├── backend/
│   ├── models/           # Mongoose Data Schemas (User, MenuItem, Order)
│   ├── routes/           # REST API Endpoints (Auth, Menu, Order, Billing, Reports)
│   ├── .env              # Backend Environment Variables
│   ├── seed.js           # Default Staff Accounts Seeder Script
│   └── server.js         # Server Entry Point & Socket.io Initialization
└── frontend/
    ├── src/
    │   ├── context/      # Auth & Socket Global Context Providers
    │   ├── pages/        # Customer Menu, Kitchen KDS, Admin, Billing, Login
    │   ├── App.jsx       # App Routing & Protected Route Guards
    │   └── main.jsx
    └── .env              # Frontend Environment Variables
