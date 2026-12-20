
import {
  ArrowRight,
  Leaf,
  Truck,
  ShieldCheck,
  RefreshCw,
  Tag,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.css";
import FeaturedProducts from "../components/FeaturedProducts";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-tag">
            <Leaf size={15} />
            <span>LIVE BEAUTIFULLY.</span>
          </div>

          <h1>
            Discover Your
            <br />
            Everyday <span>Essentials.</span>
          </h1>

          <p>
            Thoughtfully selected products for your everyday life.
            Discover timeless designs, quality essentials and
            little things that make life beautiful.
          </p>

          <div className="hero-buttons">
            <Link to="/shop" className="shop-button">
              Shop Now
              <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="explore-button">
              Explore Collections
            </Link>
          </div>

          {/* Store Benefits */}
          <div className="hero-benefits">
            <div className="hero-benefit">
              <Truck size={23} />
              <div>
                <strong>Delivery Time</strong>
                <small>2 - 3 Working Days</small>
              </div>
            </div>

            <div className="hero-benefit">
              <ShieldCheck size={23} />
              <div>
                <strong>Secure Shopping</strong>
                <small>Safe checkout</small>
              </div>
            </div>

            <div className="hero-benefit">
              <RefreshCw size={23} />
              <div>
                <strong>Easy Returns</strong>
                <small>Hassle-free shopping</small>
              </div>
            </div>
          </div>
        </div>
        

        {/* Hero Image */}
        <div className="hero-image">
          <img
            src="https://www.wallpics.com/cdn/shop/articles/the-5-best-ways-to-incorporate-olive-green-into-your-home-d-cor.png?v=1770625574&width=1600"
            alt="Beautiful lifestyle shopping collection"
          />

          <div className="image-label">
            <span>THE OLIVÉ COLLECTION</span>
            <strong>Live Beautifully.</strong>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Special Offers Section */}
      <section className="home-offers-section">
        <div className="offers-container">

          {/* 25% Offer */}
          <div className="offer-banner fashion-offer">
            <div className="offer-content">
              <span className="offer-label">
                <Tag size={14} />
                THE FASHION EDIT
              </span>

              <h2>
                25% OFF
              </h2>

              <h3>Women's Fashion</h3>

              <p>
                Refresh your wardrobe with timeless everyday styles.
              </p>

              <Link to="/shop" className="offer-button">
                Shop Fashion
                <ArrowRight size={16} />
              </Link>
            </div>

            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=85"
              alt="Women's fashion collection"
            />
          </div>

          {/* 50% Offer */}
          <div className="offer-banner lifestyle-offer">
            <div className="offer-content">
              <span className="offer-label">
                <Tag size={14} />
                SEASON SPECIAL
              </span>

              <h2>
                50% OFF
              </h2>

              <h3>Selected Lifestyle</h3>

              <p>
                Beautiful little essentials for your everyday living.
              </p>

              <Link to="/shop" className="offer-button">
                Shop the Sale
                <ArrowRight size={16} />
              </Link>
            </div>

            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700&q=85"
              alt="Lifestyle home collection"
            />
          </div>

        </div>
      </section>
    </main>
  );
}

export default Home;
