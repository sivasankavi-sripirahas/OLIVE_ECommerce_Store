
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  ArrowLeft,
  Star,
  CheckCircle,
  XCircle,
  Send,
} from "lucide-react";

import API from "../services/api";
import oliveHeadphones from "../assets/olive-headphones.jpg";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedMessage, setAddedMessage] = useState("");

  // Review states
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewMessage, setReviewMessage] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);


  const token = localStorage.getItem("token");

  // Fetch Product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/products/${id}`);
        setProduct(response.data.product);
        setQuantity(1);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load product details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Add to Cart
  const handleAddToCart = () => {
    if (!product || Number(product.stock) < 1) return;

    addToCart(product, quantity);
    setAddedMessage("Product added to cart successfully!");

    setTimeout(() => {
      setAddedMessage("");
    }, 2500);
  };

  // Buy Now
  const handleBuyNow = () => {
    if (!product || Number(product.stock) < 1) return;

    addToCart(product, quantity);
    navigate("/checkout");
  };

  

  // Submit or Update Review
  const handleReviewSubmit = async (event) => {
    event.preventDefault();

    setReviewMessage("");
    setReviewError("");

    if (!token) {
      setReviewError("Please login to submit a review.");
      return;
    }

    if (!comment.trim()) {
      setReviewError("Please write your review.");
      return;
    }

    try {
      setReviewLoading(true);

      const response = await API.post(
        `/products/${id}/reviews`,
        {
          rating,
          comment: comment.trim(),
        }
      );

      setProduct(response.data.product);
      setComment("");
      setRating(5);

      setReviewMessage(
        response.data.message || "Review submitted successfully!"
      );
    } catch (error) {
      setReviewError(
        error.response?.data?.message ||
          "Unable to submit your review."
      );
    } finally {
      setReviewLoading(false);
    }
  };

  // Loading
  if (loading) {
    return <p className="product-message">Loading product...</p>;
  }

  // Error
  if (error || !product) {
    return (
      <div className="product-message">
        <h2>Product Not Found</h2>
        <p>{error || "This product is unavailable."}</p>
        <Link to="/shop">Back to Shop</Link>
      </div>
    );
  }

  // Product Image
  const productImage =
    product.name === "Wireless Headphones"
      ? oliveHeadphones
      : product.image;

  // Price Details
  const originalPrice = Number(product.price) || 0;
  const offerPrice = Number(product.offerPrice);

  const hasOffer =
    product.offerPrice !== null &&
    product.offerPrice !== undefined &&
    product.offerPrice !== "" &&
    offerPrice > 0 &&
    offerPrice < originalPrice;

  const discountPercentage = hasOffer
    ? Math.round(
        ((originalPrice - offerPrice) / originalPrice) * 100
      )
    : 0;

  // Rating
  const ratingValue = Math.min(
    5,
    Math.max(0, Number(product.rating) || 0)
  );

  const reviewCount = Number(product.reviewCount) || 0;
  const reviews = product.reviews || [];

  // Stock
  const stockCount = Math.max(0, Number(product.stock) || 0);
  const inStock = stockCount > 0;
  const isLowStock = inStock && stockCount <= 5;

  return (
    <main className="product-details-page">
      <div className="product-details-container">

        {/* Back to Shop */}
        <Link to="/shop" className="back-to-shop">
          <ArrowLeft size={17} />
          Back to Shop
        </Link>

        {/* Product Details */}
        <section className="product-details">

          {/* Product Image */}
          <div className="product-details-image">

            <img
              src={productImage}
              alt={product.name}
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />

            {/* Discount Badge */}
            {hasOffer && (
              <span className="details-discount-badge">
                {discountPercentage}% OFF
              </span>
            )}

          </div>

          {/* Product Information */}
          <div className="product-details-info">

            {/* Product Badges */}
            <div className="product-badges">
              {product.isNewArrival && (
                <span className="details-new-badge">
                  NEW ARRIVAL
                </span>
              )}

              {product.isBestSeller && (
                <span className="details-best-badge">
                  BEST SELLER
                </span>
              )}
            </div>

            {/* Category */}
            <span className="product-category">
              {product.category}
              {product.subcategory &&
                ` / ${product.subcategory}`}
            </span>

            <h1>{product.name}</h1>

            {/* Star Rating */}
            <div className="product-rating">
              <div className="product-rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill={
                      star <= Math.round(ratingValue)
                        ? "currentColor"
                        : "none"
                    }
                    className={
                      star <= Math.round(ratingValue)
                        ? "rating-star-filled"
                        : "rating-star-empty"
                    }
                  />
                ))}
              </div>

              <span className="product-rating-text">
                {ratingValue > 0
                  ? ratingValue.toFixed(1)
                  : "No ratings"}

                {reviewCount > 0 &&
                  ` (${reviewCount} Reviews)`}
              </span>
            </div>

            {/* Product Price */}
            <div className="product-details-pricing">

              {hasOffer ? (
                <>
                  <strong className="product-offer-price">
                    Rs. {offerPrice.toLocaleString("en-LK")}
                  </strong>

                  <span className="product-original-price">
                    Rs. {originalPrice.toLocaleString("en-LK")}
                  </span>

                  <span className="product-discount-badge">
                    {discountPercentage}% OFF
                  </span>
                </>
              ) : (
                <strong className="product-price">
                  Rs. {originalPrice.toLocaleString("en-LK")}
                </strong>
              )}

            </div>

            {/* Stock Status */}
            <div
              className={`product-stock-status ${
                !inStock
                  ? "out-of-stock"
                  : isLowStock
                  ? "low-stock"
                  : "in-stock"
              }`}
            >
              {inStock ? (
                <CheckCircle size={17} />
              ) : (
                <XCircle size={17} />
              )}

              <span>
                {!inStock
                  ? "Out of Stock"
                  : isLowStock
                  ? "Only a few items left"
                  : "In Stock"}
              </span>
            </div>

            {inStock && (
              <p className="product-stock">
                {stockCount} items available
              </p>
            )}

            {/* Quantity */}
            <div className="quantity-control">
              <span>Quantity</span>

              <div className="quantity-buttons">

                <button
                  type="button"
                  disabled={!inStock || quantity <= 1}
                  onClick={() =>
                    setQuantity((previous) =>
                      Math.max(1, previous - 1)
                    )
                  }
                >
                  -
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  disabled={
                    !inStock || quantity >= stockCount
                  }
                  onClick={() =>
                    setQuantity((previous) =>
                      Math.min(stockCount, previous + 1)
                    )
                  }
                >
                  +
                </button>

              </div>
            </div>

            {/* Action Buttons */}
            <div className="product-action-buttons">

              <button
                type="button"
                className="add-to-cart-button"
                disabled={!inStock}
                onClick={handleAddToCart}
              >
                <ShoppingBag size={18} />
                {inStock ? "Add to Cart" : "Out of Stock"}
              </button>

              <button
                type="button"
                className="buy-now-button"
                disabled={!inStock}
                onClick={handleBuyNow}
              >
                Buy Now
              </button>

            </div>



            {/* Cart Success Message */}
            {addedMessage && (
              <p className="cart-success-message">
                {addedMessage}
              </p>
            )}

            {/* Product Information */}
            <section className="product-information">

              <details className="information-item">
                <summary>PRODUCT INFORMATION</summary>

                <div className="information-content">
                  <p>
                    {product.description ||
                      "Product information is currently unavailable."}
                  </p>
                </div>
              </details>

              <details className="information-item">
                <summary>DELIVERY INFORMATION</summary>

                <div className="information-content">

                  <h4>
                    2 - 3 Working Days from the date of product
                    availability
                  </h4>

                  <p>
                    We work with trusted and exceptional courier
                    services to make sure your order is received
                    safely on time. Delivery times will be from
                    Monday to Saturday and will not occur on
                    Sundays &amp; Mercantile Holidays. There is an
                    additional cost for delivery. Any orders placed
                    on weekends will be dispatched on Monday.
                    We will try our best to accommodate any special
                    delivery instructions; however this may cause
                    an extra delay from our normal delivery timings.
                  </p>

                  <p>
                    * We will try our best to deliver orders within
                    the allocated delivery time. However there may
                    be unforeseen circumstances that may cause a
                    delivery to be delayed. If this occurs we
                    apologize in advance and will aim to get the
                    order to you as soon as we can.
                  </p>

                </div>
              </details>

            </section>

          </div>
        </section>

        {/* Customer Reviews */}
        <section className="customer-reviews-section">

          <div className="reviews-heading">
            <span>CUSTOMER FEEDBACK</span>

            <h2>Reviews &amp; Ratings</h2>

            <p>
              See what our customers say about this product.
            </p>
          </div>

          {/* Average Rating */}
          <div className="reviews-summary">

            <strong>{ratingValue.toFixed(1)}</strong>

            <div>
              <div className="product-rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    fill={
                      star <= Math.round(ratingValue)
                        ? "currentColor"
                        : "none"
                    }
                    className={
                      star <= Math.round(ratingValue)
                        ? "rating-star-filled"
                        : "rating-star-empty"
                    }
                  />
                ))}
              </div>

              <p>{reviewCount} customer reviews</p>
            </div>

          </div>

          {/* Review Form */}
          <div className="review-form-container">

            <h3>Write a Review</h3>

            {token ? (
              <form
                className="review-form"
                onSubmit={handleReviewSubmit}
              >

                <label>Your Rating</label>

                <div className="review-star-selector">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      aria-label={`${star} star rating`}
                    >
                      <Star
                        size={30}
                        fill={
                          star <= rating
                            ? "currentColor"
                            : "none"
                        }
                        className={
                          star <= rating
                            ? "rating-star-filled"
                            : "rating-star-empty"
                        }
                      />
                    </button>
                  ))}
                </div>

                <label htmlFor="review-comment">
                  Your Review
                </label>

                <textarea
                  id="review-comment"
                  value={comment}
                  onChange={(event) =>
                    setComment(event.target.value)
                  }
                  placeholder="Share your experience with this product..."
                  rows={5}
                  maxLength={1000}
                  required
                />

                <small>
                  {comment.length}/1000 characters
                </small>

                <button
                  type="submit"
                  className="submit-review-button"
                  disabled={reviewLoading}
                >
                  <Send size={16} />

                  {reviewLoading
                    ? "Submitting..."
                    : "Submit Review"}
                </button>

              </form>
            ) : (
              <p className="review-login-message">
                Please <Link to="/login">login</Link> to write
                a review.
              </p>
            )}

            {reviewMessage && (
              <p className="review-success-message">
                {reviewMessage}
              </p>
            )}

            {reviewError && (
              <p className="review-error-message">
                {reviewError}
              </p>
            )}

          </div>

          {/* Reviews List */}
          <div className="reviews-list">

            <h3>Customer Reviews ({reviewCount})</h3>

            {reviews.length === 0 ? (
              <p className="no-reviews-message">
                No reviews yet. Be the first to review this
                product!
              </p>
            ) : (
              reviews.map((review, index) => (
                <article
                  className="review-card"
                  key={review._id || index}
                >

                  <div className="review-card-header">

                    <div className="review-avatar">
                      {(review.name || "C")
                        .charAt(0)
                        .toUpperCase()}
                    </div>

                    <div>
                      <h4>{review.name || "Customer"}</h4>

                      <div className="product-rating-stars">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={15}
                            fill={
                              star <= Number(review.rating)
                                ? "currentColor"
                                : "none"
                            }
                            className={
                              star <= Number(review.rating)
                                ? "rating-star-filled"
                                : "rating-star-empty"
                            }
                          />
                        ))}
                      </div>
                    </div>

                  </div>

                  <p className="review-comment">
                    {review.comment}
                  </p>

                  <small className="review-date">
                    {review.createdAt
                      ? new Date(
                          review.createdAt
                        ).toLocaleDateString("en-GB")
                      : ""}
                  </small>

                </article>
              ))
            )}

          </div>
        </section>

      </div>
    </main>
  );
}

export default ProductDetails;
