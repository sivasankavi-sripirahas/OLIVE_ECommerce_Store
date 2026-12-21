
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  ArrowLeft,
  Star,
  CheckCircle,
  XCircle,
  Send,
  X,
  Ruler,
} from "lucide-react";

import API from "../services/api";
import oliveHeadphones from "../assets/olive-headphones.jpg";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

const colourHex = {
  Black: "#292D22",
  Cream: "#F2E8D5",
  Olive: "#68734A",
  Pink: "#B9A1A1",
  White: "#FFFFFF",
};

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedMessage, setAddedMessage] = useState("");

  // Size and Colour
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColour, setSelectedColour] = useState("");
  const [selectionError, setSelectionError] = useState("");
  const [showSizeGuide, setShowSizeGuide] = useState(false);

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
        const fetchedProduct = response.data.product;

        setProduct(fetchedProduct);
        setQuantity(1);
        setSelectedSize("");
        setSelectedColour("");
        setSelectionError("");
        setAddedMessage("");

        console.log("PRODUCT DATA:", fetchedProduct);
        console.log("SIZES:", fetchedProduct.sizes);
        console.log("COLOURS:", fetchedProduct.colours);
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

  // Validate Product Options
  const validateSelections = () => {
    if (sizes.length > 0 && !selectedSize) {
      setSelectionError("Please select a size.");
      return false;
    }

    if (colours.length > 0 && !selectedColour) {
      setSelectionError("Please select a colour.");
      return false;
    }

    setSelectionError("");
    return true;
  };

  // Add to Cart
  const handleAddToCart = () => {
    if (!product || stockCount < 1) return;

    if (!validateSelections()) return;

    addToCart(product, quantity, {
      size: selectedSize,
      colour: selectedColour,
    });

    setAddedMessage("Product added to cart successfully!");

    setTimeout(() => {
      setAddedMessage("");
    }, 2500);
  };

  // Buy Now
  const handleBuyNow = () => {
    if (!product || stockCount < 1) return;

    if (!validateSelections()) return;

    addToCart(product, quantity, {
      size: selectedSize,
      colour: selectedColour,
    });

    navigate("/checkout");
  };

  // Submit Review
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
        response.data.message ||
          "Review submitted successfully!"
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
    return (
      <p className="product-message">
        Loading product...
      </p>
    );
  }

  // Error
  if (error || !product) {
    return (
      <div className="product-message">
        <h2>Product Not Found</h2>

        <p>
          {error || "This product is unavailable."}
        </p>

        <Link to="/shop">
          Back to Shop
        </Link>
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
  const stockCount = Math.max(
    0,
    Number(product.stock) || 0
  );

  const inStock = stockCount > 0;
  const isLowStock = inStock && stockCount <= 5;

  // Product Sizes and Colours
  const sizes = Array.isArray(product.sizes)
    ? product.sizes
    : [];

  const colours = Array.isArray(product.colours)
    ? product.colours
    : [];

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

            {/* Only One Badge */}
            {product.isNewArrival ? (
              <span className="details-new-badge">
                NEW ARRIVAL
              </span>
            ) : product.isBestSeller ? (
              <span className="details-best-badge">
                BEST SELLER
              </span>
            ) : null}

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

            {/* Select Size */}
            {sizes.length > 0 && (
              <div className="product-variant-section">
                <div className="variant-heading">
                  <span>Select Size</span>

                  <button
                    type="button"
                    className="size-guide-button"
                    onClick={() => setShowSizeGuide(true)}
                  >
                    <Ruler size={15} />
                    Size Guide
                  </button>
                </div>

                <div className="product-size-options">
                  {sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      className={`product-size-button ${
                        selectedSize === size ? "selected" : ""
                      }`}
                      onClick={() => {
                        setSelectedSize(size);
                        setSelectionError("");
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Select Colour */}
            {colours.length > 0 && (
              <div className="product-variant-section">
                <div className="variant-heading">
                  <span>Select Colour</span>

                  {selectedColour && (
                    <span className="selected-colour-name">
                      {selectedColour}
                    </span>
                  )}
                </div>

                <div className="product-colour-options">
                  {colours.map((colour) => (
                    <button
                      type="button"
                      key={colour}
                      className={`product-colour-button ${
                        selectedColour === colour
                          ? "selected"
                          : ""
                      }`}
                      style={{
                        "--colour-value":
                          colourHex[colour] || colour,
                      }}
                      onClick={() => {
                        setSelectedColour(colour);
                        setSelectionError("");
                      }}
                      aria-label={`Select ${colour}`}
                      title={colour}
                    >
                      <span />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Selection Error */}
            {selectionError && (
              <p className="variant-error-message">
                {selectionError}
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
                    2 - 3 Working Days from the date of
                    product availability
                  </h4>

                  <p>
                    We work with trusted and exceptional
                    courier services to make sure your order
                    is received safely on time. Delivery times
                    will be from Monday to Saturday and will
                    not occur on Sundays &amp; Mercantile
                    Holidays. There is an additional cost for
                    delivery. Any orders placed on weekends
                    will be dispatched on Monday. We will try
                    our best to accommodate any special
                    delivery instructions; however this may
                    cause an extra delay from our normal
                    delivery timings.
                  </p>

                  <p>
                    * We will try our best to deliver orders
                    within the allocated delivery time.
                    However there may be unforeseen
                    circumstances that may cause a delivery
                    to be delayed. If this occurs we
                    apologize in advance and will aim to get
                    the order to you as soon as we can.
                  </p>
                </div>
              </details>
            </section>
          </div>
        </section>

        {/* Size Guide Modal */}
        {showSizeGuide && (
          <div
            className="size-guide-overlay"
            onClick={() => setShowSizeGuide(false)}
          >
            <div
              className="size-guide-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="size-guide-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="size-guide-close"
                onClick={() => setShowSizeGuide(false)}
                aria-label="Close size guide"
              >
                <X size={21} />
              </button>

              <span className="size-guide-eyebrow">
                OLIVÉ SIZE GUIDE
              </span>

              <h2 id="size-guide-title">
                Find Your Perfect Fit
              </h2>

              <p>
                Use this general clothing size guide to help
                choose your size.
              </p>

              <div className="size-guide-table-wrapper">
                <table className="size-guide-table">
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Bust (in)</th>
                      <th>Waist (in)</th>
                      <th>Hip (in)</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td>XS</td>
                      <td>30–32</td>
                      <td>24–26</td>
                      <td>33–35</td>
                    </tr>
                    <tr>
                      <td>S</td>
                      <td>32–34</td>
                      <td>26–28</td>
                      <td>35–37</td>
                    </tr>
                    <tr>
                      <td>M</td>
                      <td>34–36</td>
                      <td>28–30</td>
                      <td>37–39</td>
                    </tr>
                    <tr>
                      <td>L</td>
                      <td>36–38</td>
                      <td>30–32</td>
                      <td>39–41</td>
                    </tr>
                    <tr>
                      <td>XL</td>
                      <td>38–40</td>
                      <td>32–34</td>
                      <td>41–43</td>
                    </tr>
                    <tr>
                      <td>XXL</td>
                      <td>40–42</td>
                      <td>34–36</td>
                      <td>43–45</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <small>
                Measurements are general guidelines. Actual
                sizing may vary depending on the product.
              </small>
            </div>
          </div>
        )}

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
                          star <= rating ? "currentColor" : "none"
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
            <h3>
              Customer Reviews ({reviewCount})
            </h3>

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
                      <h4>
                        {review.name || "Customer"}
                      </h4>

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
