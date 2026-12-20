
import { Leaf, Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <span>WELCOME TO OLIVE STORE</span>

        <h1>
          Simple Living,
          <br />
          Beautiful Choices.
        </h1>

        <p>
          Discover thoughtfully selected everyday essentials
          that bring comfort, simplicity and beauty into your life.
        </p>

        <Link to="/shop" className="about-shop-button">
          Explore Our Collection
        </Link>
      </section>

      {/* Our Story Section */}
      <section className="about-story">

        <div className="about-story-content">
          <span className="about-label">OUR STORY</span>

          <h2>A little more beauty in everyday life.</h2>

          <p>
            Olive Store is created for people who appreciate
            simple designs, timeless style and meaningful details.
          </p>

          <p>
            From everyday essentials to beautiful lifestyle
            products, we believe shopping should feel simple,
            comfortable and enjoyable.
          </p>

          <Link to="/shop" className="about-text-link">
            Discover Our Products →
          </Link>
        </div>

        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
            alt="Beautiful minimal home interior"
          />
        </div>

      </section>

      {/* Why Choose Us Section */}
      <section className="about-values">

        <div className="about-section-heading">
          <span className="about-label">WHY OLIVE STORE</span>
          <h2>What makes us special?</h2>
          <p>
            A simple shopping experience with thoughtful choices.
          </p>
        </div>

        <div className="about-values-grid">

          <div className="about-value-card">
            <Leaf size={32} />

            <h3>Simple Living</h3>

            <p>
              Thoughtful choices for a simple and beautiful lifestyle.
            </p>
          </div>

          <div className="about-value-card">
            <Heart size={32} />

            <h3>Made with Care</h3>

            <p>
              We value quality, comfort and customer happiness.
            </p>
          </div>

          <div className="about-value-card">
            <ShoppingBag size={32} />

            <h3>Easy Shopping</h3>

            <p>
              Enjoy a smooth and convenient online shopping experience.
            </p>
          </div>

        </div>
      </section>

      {/* Closing Section */}
      <section className="about-quote">
        <h2>Live Simply. Choose Beautifully.</h2>

        <p>
          Thank you for being part of Olive Store.
        </p>

        <Link to="/shop" className="about-shop-button">
          Start Shopping
        </Link>
      </section>

    </main>
  );
}

export default About;
