
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import API from "../services/api";
import ProductCard from "./ProductCard";
import "./FeaturedProducts.css";

const categories = [
  {
    name: "Women's Fashion",
    categoryValue: "Women's Fashion",
    image:
      "https://img.magnific.com/free-photo/two-young-beautiful-smiling-hipster-girls-trendy-summer-dress_158538-485.jpg?semt=ais_hybrid&w=740&q=80",
    description: "Timeless style for every day",
  },
  {
    name: "Men's Fashion",
    categoryValue: "Men's Fashion",
    image:
      "https://img.magnific.com/free-photo/young-handsome-man-street-outfit_1303-19654.jpg?semt=ais_hybrid&w=740&q=80",
    description: "Effortless everyday style",
  },
  {
    name: "Home & Living",
    categoryValue: "Home Decor",
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=700",
    description: "Beautiful pieces for your home",
  },
  {
    name: "Bags & Luggage",
    categoryValue: "Bags & Accessories",
    image:
      "https://www.soulesthetic.com/cdn/shop/articles/Cover_Image_d1a73df5-1168-461d-8eb1-ccfaeb025ad7.png?v=1785683184",
    description: "Everyday style essentials",
  },
  {
    name: "Tech & Gadgets",
    categoryValue: "Tech & Gadgets",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJRA_8Jgq4D1h6PScWNBMXNfkOvDtNQAPjEPztl8Og6A&s=10",
    description: "Smart essentials for modern living",
  },
  {
    name: "Lifestyle",
    categoryValue: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700",
    description: "Little things for better living",
  },
];

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await API.get("/products");

        setProducts(
          (response.data.products || []).slice(0, 5)
        );
      } catch (error) {
        console.error("Unable to load featured products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <>
      {/* Shop By Category */}
      <section className="featured-section">
        <div className="featured-heading">
          <div>
            <span className="section-label">
              EXPLORE OUR COLLECTION
            </span>

            <h2>Shop By Category</h2>
          </div>

          <Link to="/shop" className="view-all">
            View All <ArrowRight size={17} />
          </Link>
        </div>

        <div className="product-grid category-grid">
          {categories.map((category) => (
            <Link
              to={
                category.categoryValue === "Lifestyle"
                  ? "/lifestyle"
                  : `/shop?category=${encodeURIComponent(
                      category.categoryValue
                    )}`
              }
              className="category-card"
              key={category.name}
            >
              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                />
              </div>

              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>

                <span>
                  Explore Collection <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="home-featured-products">
        <div className="home-featured-heading">
          <div className="featured-title-content">
            <span className="section-label">
              HANDPICKED FOR YOU
            </span>

            <h2>Featured Products</h2>
          </div>

          <Link to="/shop" className="featured-view-all">
            View All Products <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <p className="featured-loading">
            Loading products...
          </p>
        ) : products.length === 0 ? (
          <p className="featured-loading">
            No products available yet.
          </p>
        ) : (
          <div className="home-featured-grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default FeaturedProducts;
