
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  UserRound,
  Menu,
  X,
  Leaf,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchText.trim();

    if (query) {
      navigate(`/shop?search=${encodeURIComponent(query)}`);
      setSearchOpen(false);
      setMenuOpen(false);
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Brand Logo */}
        {/* OLIVÉ Brand Logo */}
{/* OLIVÉ Brand Logo */}
<Link
  to="/"
  className="navbar-logo"
  onClick={closeMenu}
>
  {/* Same Leaf SVG as Login page */}
  <svg
    className="auth-logo-icon navbar-logo-icon"
    viewBox="0 0 48 42"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M24 37C24 23 15 12 5 8C5 23 12 33 24 37Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M24 37C24 23 33 12 43 8C43 23 36 33 24 37Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M24 36V7C24 7 17 13 17 20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M24 36V7C24 7 31 13 31 20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>

  <span className="navbar-brand-name">OLIVÉ</span>

  <small className="navbar-tagline">
    LIVE BEAUTIFULLY.
  </small>
</Link>

        {/* Desktop Navigation */}
        <nav className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/my-orders">My Orders</Link>

          {isAdmin && (
            <Link to="/admin/orders">Admin Orders</Link>
          )}

          {isAdmin && (
            <Link to="/admin/products">Add Products</Link>
          )}

          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* Navbar Actions */}
        <div className="navbar-actions">

          <button
            type="button"
            aria-label="Search"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setMenuOpen(false);
            }}
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          <Link to="/login" aria-label="Account">
            <UserRound size={20} />
          </Link>

          <Link
            to="/cart"
            className="cart-icon"
            aria-label="Shopping cart"
          >
            <ShoppingBag size={20} />
            <span className="cart-count">{cartCount}</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
            }}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="mobile-nav">

          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/shop" onClick={closeMenu}>
            Shop
          </Link>

          <Link to="/my-orders" onClick={closeMenu}>
            My Orders
          </Link>

          {isAdmin && (
            <>
              <div className="mobile-nav-divider" />

              <span className="mobile-nav-label">
                ADMIN PANEL
              </span>

              <Link to="/admin/orders" onClick={closeMenu}>
                Admin Orders
              </Link>

              <Link to="/admin/products" onClick={closeMenu}>
                Add Products
              </Link>
            </>
          )}

          <div className="mobile-nav-divider" />

          <Link to="/about" onClick={closeMenu}>
            About
          </Link>

          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>

        </nav>
      )}

      {/* Search Panel */}
      {searchOpen && (
        <div className="navbar-search-panel">
          <form onSubmit={handleSearch}>
            <Search size={19} />

            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              autoFocus
            />

            <button type="submit">Search</button>
          </form>
        </div>
      )}

    </header>
  );
}

export default Navbar;
