# OLIVÉ – E-Commerce Store

**LIVE BEAUTIFULLY.**

OLIVÉ is a modern, responsive full-stack e-commerce web application designed to provide a smooth and elegant online shopping experience. It allows customers to explore products, manage their shopping cart, place orders, and track their purchases.

## ✨ Features

### Customer Features
- User Registration and Login
- Browse and Search Products
- Filter Products by Category
- View Detailed Product Information
- Add Products to Shopping Cart
- Update Cart Quantities
- View Product Offers and Ratings
- Secure Checkout
- Place Orders
- View Order History and Status

### Admin Features
- Admin Authentication
- Add New Products
- Edit Product Details
- Delete Products
- Manage Product Prices and Offers
- Manage Product Stock
- View Customer Orders
- Update Order Status

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS3
- React Router DOM
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

### Tools
- Visual Studio Code
- MongoDB Atlas
- MongoDB Compass
- Git & GitHub

## 🎨 Design

- Minimal and elegant interface
- Olive green and warm cream colour palette
- Responsive layouts for desktop, tablet and mobile
- User-friendly navigation
- Modern product cards and shopping experience

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ECommerce_Store
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend using the development script configured in `package.json`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend uses the API base URL:

```text
http://localhost:5000/api
```

## 🔐 Security

- Password-based user authentication
- JWT-based authentication
- Role-based admin access
- Environment variables for sensitive configuration

## 📱 Responsive Design

OLIVÉ is designed to work across:
- Desktop
- Tablet
- Mobile

## 👩‍💻 Developer

**Sivasankavi Sripirahas**

BSc (Hons) in Software Engineering

## 🌿 Brand

**OLIVÉ – LIVE BEAUTIFULLY.**

An elegant shopping experience for everyday essentials.