# OLIVÉ – E-Commerce Store

\<h3 align="center">LIVE BEAUTIFULLY.\</h3>

\<p align="center">
&#x20; A modern, elegant and responsive full-stack e-commerce web application.
\</p>

\<p align="center">
&#x20; \<img src="./frontend/src/assets/hero.png" alt="OLIVÉ E-Commerce Store" width="100%">
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB](https://img.shields.io/badge/React-20232A?style=for-the-badge\&logo=react\&logoColor=61DAFB)" alt="React">
&#x20; \<img src="[https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white](https://img.shields.io/badge/Node.js-339933?style=for-the-badge\&logo=node.js\&logoColor=white)" alt="Node.js">
&#x20; \<img src="[https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white](https://img.shields.io/badge/Express.js-000000?style=for-the-badge\&logo=express\&logoColor=white)" alt="Express">
&#x20; \<img src="[https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)" alt="MongoDB">
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript">
\</p>

---

## 📌 Project Overview

**OLIVÉ** is a full-stack e-commerce web application developed to provide customers with a simple, elegant and user-friendly online shopping experience.

The application includes customer authentication, product browsing, shopping cart management, order placement and an administrative dashboard for managing products and customer orders.

Designed with a minimal olive-green and warm-cream colour palette, OLIVÉ delivers a modern shopping experience across desktop, tablet and mobile devices.

## ✨ Key Features

### 🛍️ Customer Features

- User Registration and Login
- Browse All Products
- Search Products
- Filter Products by Category
- View Detailed Product Information
- Product Ratings and Customer Reviews
- View Product Offers and Discounts
- Add Products to Shopping Cart
- Update Cart Quantities
- View Order Summary
- Checkout and Place Orders
- View Order History
- Track Order Status

### ⚙️ Admin Features

- Admin Authentication
- Add New Products
- Edit Existing Products
- Delete Products
- Manage Product Prices and Offer Prices
- Manage Product Stock
- Manage Product Categories
- View Customer Orders
- Update Order Status

## 🛠️ Technologies Used

| Category          | Technologies                          |
| ----------------- | ------------------------------------- |
| Frontend          | React.js, Vite, JavaScript            |
| Styling           | CSS3                                  |
| Routing           | React Router DOM                      |
| HTTP Client       | Axios                                 |
| Icons             | Lucide React                          |
| Backend           | Node.js, Express.js                   |
| Database          | MongoDB Atlas                         |
| ODM               | Mongoose                              |
| Authentication    | JSON Web Token (JWT)                  |
| Development Tools | VS Code, Git, GitHub, MongoDB Compass |

## 🎨 UI & Design

- Clean and minimal interface
- Elegant olive-green and cream colour palette
- Modern typography
- Responsive product layouts
- User-friendly navigation
- Consistent buttons and interactive elements
- Mobile, tablet and desktop support

## 📂 Project Structure

```text
ECommerce_Store/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sivasankavi-sripirahas/OLIVE_ECommerce_Store.git
cd OLIVE_ECommerce_Store
```

### 2. Backend Setup

Navigate to the backend folder and install the dependencies:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder and configure the following environment variables:

```env
PORT=5000
MONGO_URI=mongodb+srv://ssankavi07_db_user:5HbXZMDmyDRyhC6@cluster0.pn5uvpm.mongodb.net/ecommerce_store?retryWrites=true&w=majority
JWT_SECRET=1e99d89150fe98bfac3d73d0d4c3efe3200dbcb6aa7a62a93b2be5d0a0ebfbb3
```

Start the backend using the appropriate script defined in `backend/package.json`.

### 3. Frontend Setup

Open a separate terminal and navigate to the frontend folder:

```bash
cd frontend
npm install
npm run dev
```

The frontend API base URL is:

```text
http://localhost:5000/api
```

Make sure the backend server and MongoDB connection are running before testing the application.

## 🔐 Authentication & Security

- JWT-based user authentication
- Role-based admin access
- Protected routes and API endpoints
- Environment variables for sensitive configuration
- Password handling through the authentication system

## 📱 Responsive Design

OLIVÉ is designed to provide a consistent shopping experience on:

- Desktop computers
- Tablets
- Mobile devices

## 👩‍💻 Developer

**Sivasankavi Sripirahas**

BSc (Hons) in Software Engineering

GitHub: [@sivasankavi-sripirahas](https://github.com/sivasankavi-sripirahas)

---

\<p align="center">   \<strong>OLIVÉ – LIVE BEAUTIFULLY.\</strong>   \<br>   An elegant shopping experience for everyday essentials. \</p>
