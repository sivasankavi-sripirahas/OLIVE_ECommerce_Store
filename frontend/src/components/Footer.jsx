
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span>OLIVÉ</span> Store.
          </Link>

          <p>
            Thoughtfully selected products for
            simple and beautiful everyday living.
          </p>

          <div className="footer-socials">
            <a href="mailto:hello@olivestore.com">
              Email Us
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Customer Care */}
        <div className="footer-links">
          <h3>Customer Care</h3>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/my-orders">My Orders</Link>
          <a href="mailto:hello@olivestore.com">
            Email Support
          </a>
        </div>

        {/* Brand Message */}
        <div className="footer-note">
          <h3>Live Simply.</h3>
          <p>Choose better. Live beautifully.</p>
          <span>Simple Living, Better Choices.</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
