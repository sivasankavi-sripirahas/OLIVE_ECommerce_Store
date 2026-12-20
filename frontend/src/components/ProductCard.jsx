
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product, imageOverride }) {
  const { addToCart } = useCart();

  const price = Number(product.price) || 0;

  const offerPrice =
    product.offerPrice !== null &&
    product.offerPrice !== undefined &&
    product.offerPrice !== ""
      ? Number(product.offerPrice)
      : null;

  const hasOffer =
    offerPrice !== null &&
    Number.isFinite(offerPrice) &&
    offerPrice >= 0 &&
    offerPrice < price;

  const discount = hasOffer
    ? Math.round(((price - offerPrice) / price) * 100)
    : 0;

  const rating = Math.min(
    5,
    Math.max(0, Number(product.rating) || 0)
  );

  const reviewCount = Number(product.reviewCount) || 0;
  const stock = Math.max(0, Number(product.stock) || 0);

  const stockStatus =
    stock <= 0
      ? "Out of Stock"
      : stock <= 5
      ? "Low Stock"
      : "In Stock";

  const stockClass =
    stock <= 0
      ? "out-of-stock"
      : stock <= 5
      ? "low-stock"
      : "in-stock";

  const formatPrice = (value) =>
    value.toLocaleString("en-LK");

  const categoryLabel =
    product.subcategory ||
    (product.category === "Home Decor"
      ? "Home & Living"
      : product.category === "Electronics"
      ? "Tech & Gadgets"
      : product.category);

  const handleAddToCart = () => {
    if (stock > 0) {
      addToCart(product, 1);
    }
  };

  return (
    <article className="product-card">
      <Link
        to={`/product/${product._id}`}
        className="product-card-image"
      >
        <img
          src={imageOverride || product.image}
          alt={product.name}
          loading="lazy"
        />

        <div className="product-card-badges">
          {product.isNewArrival && (
            <span className="product-badge new-arrival-badge">
              NEW ARRIVAL
            </span>
          )}

          {product.isBestSeller && (
            <span className="product-badge best-seller-badge">
              BEST SELLER
            </span>
          )}
        </div>

        {hasOffer && (
          <span className="product-discount-badge">
            {discount}% OFF
          </span>
        )}
      </Link>

      <div className="product-card-info">
        <span className="product-card-category">
          {categoryLabel}
        </span>

        <h3>
          <Link to={`/product/${product._id}`}>
            {product.name}
          </Link>
        </h3>

        <div className="product-card-prices">
          {hasOffer ? (
            <>
              <div className="product-price-item">
                <small>Offer Price</small>
                <strong className="product-offer-price">
                  Rs. {formatPrice(offerPrice)}
                </strong>
              </div>

              <div className="product-price-item">
                <small>Original Price</small>
                <del>
                  Rs. {formatPrice(price)}
                </del>
              </div>
            </>
          ) : (
            <div className="product-price-item">
              <small>Original Price</small>
              <strong className="product-normal-price">
                Rs. {formatPrice(price)}
              </strong>
            </div>
          )}
        </div>

        <div className="product-card-rating">
          <div className="product-card-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={
                  star <= Math.round(rating)
                    ? "product-star-filled"
                    : "product-star-empty"
                }
              >
                ★
              </span>
            ))}
          </div>

          <small>
            {rating.toFixed(1)} ({reviewCount}{" "}
            {reviewCount === 1 ? "review" : "reviews"})
          </small>
        </div>

        <div className="product-card-stock">
          <span>Stock: {stock}</span>

          <span className={`product-stock-badge ${stockClass}`}>
            {stockStatus}
          </span>
        </div>

        <div className="product-card-actions">
          <Link
            to={`/product/${product._id}`}
            className="product-card-button"
          >
            View Details
          </Link>

          <button
            type="button"
            className="product-add-cart-button"
            onClick={handleAddToCart}
            disabled={stock <= 0}
          >
            {stock <= 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
