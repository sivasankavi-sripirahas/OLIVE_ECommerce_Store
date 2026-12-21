
import { useEffect, useState } from "react";
import API from "../services/api";
import "./AdminProducts.css";

// Lifestyle Subcategories
const lifestyleSubcategories = [
  "Drinkware & Kitchen Essentials",
  "Self-Care & Personal Care",
  "Bedroom & Relaxation",
  "Travel & Everyday Essentials",
  "Fashion & Everyday Accessories",
];

// Women's Fashion Subcategories
const womenSubcategories = [
  "Dresses",
  "Tops",
  "Bottoms",
  "Jewellery",
  "Footwear",
];

// Men's Fashion Subcategories
const menSubcategories = [
  "Shirts",
  "T-Shirts",
  "Bottoms",
  "Jewellery",
  "Footwear",
];

// Available Sizes
const availableSizes = ["XS", "S", "M", "L", "XL", "XXL"];

// Available Colours
const availableColours = [
  { name: "Black", hex: "#292D22" },
  { name: "Cream", hex: "#F2E8D5" },
  { name: "Olive", hex: "#68734A" },
  { name: "Pink", hex: "#B9A1A1" },
  { name: "White", hex: "#FFFFFF" },
];
// Fashion Subcategories That Need Sizes and Colours
const fashionSubcategories = [
  "Dresses",
  "Tops",
  "Bottoms",
  "Shirts",
  "T-Shirts",
];

// Initial Form Data
const initialFormData = {
  name: "",
  description: "",
  price: "",
  offerPrice: "",
  category: "Home Decor",
  subcategory: "",
  image: "",
  stock: "",
  sizes: [],
  colours: [],
  isNewArrival: false,
  isBestSeller: false,
};

function AdminProducts() {
  const [formData, setFormData] = useState(initialFormData);

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);
  const [productsLoading, setProductsLoading] = useState(true);

  const [deletingId, setDeletingId] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Search and Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categoriesWithSubcategories = [
    "Lifestyle",
    "Women's Fashion",
    "Men's Fashion",
  ];

  // Check Whether Product Needs Size and Colour
  const needsSizeAndColour =
    ["Women's Fashion", "Men's Fashion"].includes(formData.category) &&
    fashionSubcategories.includes(formData.subcategory);

  // Filter Products
  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      product.name?.toLowerCase().includes(search) ||
      product.category?.toLowerCase().includes(search) ||
      product.subcategory?.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Fetch All Products
  const fetchProducts = async () => {
    try {
      setProductsLoading(true);

      const response = await API.get("/products");

      setProducts(response.data.products || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load products."
      );
    } finally {
      setProductsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle Form Changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,

      ...(name === "category"
        ? {
            subcategory: "",
            sizes: [],
            colours: [],
          }
        : {}),

      ...(name === "subcategory"
        ? {
            sizes: [],
            colours: [],
          }
        : {}),
    }));
  };

  // Handle Size Selection
  const handleSizeChange = (size) => {
    setFormData((previousData) => ({
      ...previousData,
      sizes: previousData.sizes.includes(size)
        ? previousData.sizes.filter((item) => item !== size)
        : [...previousData.sizes, size],
    }));
  };

  // Handle Colour Selection
  const handleColourChange = (colour) => {
    setFormData((previousData) => ({
      ...previousData,
      colours: previousData.colours.includes(colour)
        ? previousData.colours.filter((item) => item !== colour)
        : [...previousData.colours, colour],
    }));
  };

  // Reset Form
  const resetForm = () => {
    setFormData({ ...initialFormData });
    setEditingId(null);
  };

  // Add / Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (
      categoriesWithSubcategories.includes(formData.category) &&
      !formData.subcategory
    ) {
      setError("Please select a product subcategory.");
      return;
    }

    if (
      needsSizeAndColour &&
      formData.sizes.length === 0
    ) {
      setError("Please select at least one available size.");
      return;
    }

    if (
      needsSizeAndColour &&
      formData.colours.length === 0
    ) {
      setError("Please select at least one available colour.");
      return;
    }

    const originalPrice = Number(formData.price);

    const discountPrice =
      formData.offerPrice === ""
        ? null
        : Number(formData.offerPrice);

    if (
      !Number.isFinite(originalPrice) ||
      originalPrice <= 0
    ) {
      setError("Please enter a valid original price.");
      return;
    }

    if (
      discountPrice !== null &&
      (!Number.isFinite(discountPrice) ||
        discountPrice < 0 ||
        discountPrice >= originalPrice)
    ) {
      setError(
        "Offer price must be lower than the original price."
      );
      return;
    }

    if (
      !Number.isFinite(Number(formData.stock)) ||
      Number(formData.stock) < 0
    ) {
      setError("Please enter a valid stock quantity.");
      return;
    }

    setLoading(true);

    try {
      const productData = {
        ...formData,
        price: originalPrice,
        offerPrice: discountPrice,
        stock: Number(formData.stock),
        sizes: needsSizeAndColour ? formData.sizes : [],
        colours: needsSizeAndColour ? formData.colours : [],
        isNewArrival: Boolean(formData.isNewArrival),
        isBestSeller: Boolean(formData.isBestSeller),

        ...(!categoriesWithSubcategories.includes(formData.category)
          ? { subcategory: "" }
          : {}),
      };

      let response;

      if (editingId) {
        response = await API.put(
          `/products/${editingId}`,
          productData
        );

        setMessage(
          response.data.message ||
            "Product updated successfully!"
        );
      } else {
        response = await API.post(
          "/products",
          productData
        );

        setMessage(
          response.data.message ||
            "Product added successfully!"
        );
      }

      resetForm();

      await fetchProducts();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to save product. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Edit Product
  const handleEdit = (product) => {
    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      offerPrice:
        product.offerPrice === null ||
        product.offerPrice === undefined
          ? ""
          : product.offerPrice,
      category: product.category || "Home Decor",
      subcategory: product.subcategory || "",
      image: product.image || "",
      stock: product.stock ?? "",
      sizes: Array.isArray(product.sizes) ? product.sizes : [],
      colours: Array.isArray(product.colours) ? product.colours : [],
      isNewArrival: Boolean(product.isNewArrival),
      isBestSeller: Boolean(product.isBestSeller),
    });

    setEditingId(product._id);

    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Cancel Edit
  const handleCancelEdit = () => {
    resetForm();
    setMessage("");
    setError("");
  };

  // Delete Product
  const handleDelete = async (productId, productName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${productName}"?`
    );

    if (!confirmDelete) return;

    setMessage("");
    setError("");
    setDeletingId(productId);

    try {
      const response = await API.delete(
        `/products/${productId}`
      );

      setProducts((previousProducts) =>
        previousProducts.filter(
          (product) => product._id !== productId
        )
      );

      if (editingId === productId) {
        resetForm();
      }

      setMessage(
        response.data.message ||
          "Product deleted successfully!"
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to delete product. Please try again."
      );
    } finally {
      setDeletingId("");
    }
  };

  // Clear Search and Filter
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
  };

  // Get Stock Status
  const getStockStatus = (stock) => {
    if (Number(stock) <= 0) {
      return {
        label: "Out of Stock",
        className: "out-of-stock",
      };
    }

    if (Number(stock) <= 5) {
      return {
        label: "Low Stock",
        className: "low-stock",
      };
    }

    return {
      label: "In Stock",
      className: "in-stock",
    };
  };

  // Calculate Discount
  const getDiscount = (product) => {
    const originalPrice = Number(product.price);
    const offerPrice = Number(product.offerPrice);

    if (
      product.offerPrice !== null &&
      product.offerPrice !== undefined &&
      product.offerPrice !== "" &&
      originalPrice > 0 &&
      offerPrice >= 0 &&
      offerPrice < originalPrice
    ) {
      return Math.round(
        ((originalPrice - offerPrice) / originalPrice) * 100
      );
    }

    return 0;
  };

  // Format Price
  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("en-LK");
  };

  return (
    <main className="admin-products-page">
      <div className="admin-products-container">

        {/* Page Heading */}
        <div className="admin-products-heading">
          <span>OLIVÉ ADMIN</span>

          <h1>
            {editingId ? "Edit Product" : "Add New Product"}
          </h1>

          <p>
            {editingId
              ? "Update your OLIVÉ product details."
              : "Add products to your OLIVÉ collection."}
          </p>
        </div>

        {/* Product Form */}
        <form
          className="admin-product-form"
          onSubmit={handleSubmit}
        >

          {/* Product Name */}
          <div className="admin-form-group">
            <label>Product Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </div>

          {/* Description */}
          <div className="admin-form-group">
            <label>Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="4"
              required
            />
          </div>

          {/* Original Price and Offer Price */}
          <div className="admin-form-row">

            <div className="admin-form-group">
              <label>Original Price (Rs.)</label>

              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="4500"
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div className="admin-form-group">
              <label>Offer Price (Rs.)</label>

              <input
                type="number"
                name="offerPrice"
                value={formData.offerPrice}
                onChange={handleChange}
                placeholder="Leave empty if no offer"
                min="0"
                step="0.01"
              />
            </div>

          </div>

          {/* Stock Quantity */}
          <div className="admin-form-group">
            <label>Stock Quantity</label>

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="10"
              min="0"
              required
            />
          </div>

          {/* Main Category */}
          <div className="admin-form-group">
            <label>Category</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="Home Decor">Home & Living</option>
              <option value="Bags & Accessories">Bags & Accessories</option>
              <option value="Tech & Gadgets">Tech & Gadgets</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Women's Fashion">Women's Fashion</option>
              <option value="Men's Fashion">Men's Fashion</option>
            </select>
          </div>

          {/* Lifestyle Subcategory */}
          {formData.category === "Lifestyle" && (
            <div className="admin-form-group">
              <label>Lifestyle Subcategory</label>

              <select
                name="subcategory"
                value={formData.subcategory}
                onChange={handleChange}
                required
              >
                <option value="">Select Subcategory</option>

                {lifestyleSubcategories.map((subcategory) => (
                  <option key={subcategory} value={subcategory}>
                    {subcategory}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Women's Fashion Subcategory */}
          {formData.category === "Women's Fashion" && (
            <div className="admin-form-group">
              <label>Women's Fashion Subcategory</label>

              <select
                name="subcategory"
                value={formData.subcategory}
                onChange={handleChange}
                required
              >
                <option value="">Select Subcategory</option>

                {womenSubcategories.map((subcategory) => (
                  <option key={subcategory} value={subcategory}>
                    {subcategory}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Men's Fashion Subcategory */}
          {formData.category === "Men's Fashion" && (
            <div className="admin-form-group">
              <label>Men's Fashion Subcategory</label>

              <select
                name="subcategory"
                value={formData.subcategory}
                onChange={handleChange}
                required
              >
                <option value="">Select Subcategory</option>

                {menSubcategories.map((subcategory) => (
                  <option key={subcategory} value={subcategory}>
                    {subcategory}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Size and Colour Selection */}
          {needsSizeAndColour && (
            <div className="admin-fashion-options">

              {/* Available Sizes */}
              <div className="admin-form-group">
                <label>Available Sizes</label>

                <div className="admin-fashion-checkboxes">
                  {availableSizes.map((size) => (
                    <label
                      key={size}
                      className="admin-fashion-option"
                    >
                      <input
                        type="checkbox"
                        checked={formData.sizes.includes(size)}
                        onChange={() => handleSizeChange(size)}
                      />

                      <span>{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Available Colours */}
              {/* Available Colours */}
<div className="admin-form-group">
  <label>Available Colours</label>

  <div className="admin-colour-options">
    {availableColours.map((colour) => (
      <label
        key={colour.name}
        className="admin-colour-option"
      >
        <input
          type="checkbox"
          checked={formData.colours.includes(colour.name)}
          onChange={() => handleColourChange(colour.name)}
        />

        <span
          className={`admin-colour-circle ${
            formData.colours.includes(colour.name)
              ? "selected"
              : ""
          }`}
          style={{ backgroundColor: colour.hex }}
        />

        <span className="admin-colour-name">
          {colour.name}
        </span>
      </label>
    ))}
  </div>
</div>

            </div>
          )}

          {/* Product Image */}
          <div className="admin-form-group">
            <label>Product Image URL</label>

            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/product.jpg"
              required
            />
          </div>

          {/* Product Badges */}
          <div className="admin-product-options">

            <label className="admin-option-label">
              Product Labels
            </label>

            <label className="admin-checkbox-option">
              <input
                type="checkbox"
                name="isNewArrival"
                checked={formData.isNewArrival}
                onChange={handleChange}
              />

              <span>New Arrival</span>
            </label>

            <label className="admin-checkbox-option">
              <input
                type="checkbox"
                name="isBestSeller"
                checked={formData.isBestSeller}
                onChange={handleChange}
              />

              <span>Best Seller</span>
            </label>

          </div>

          {/* Success Message */}
          {message && (
            <p className="admin-success">{message}</p>
          )}

          {/* Error Message */}
          {error && (
            <p className="admin-error">{error}</p>
          )}

          {/* Form Buttons */}
          <div className="admin-product-buttons">

            <button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : editingId
                ? "Update Product"
                : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                className="admin-cancel-edit"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            )}

          </div>
        </form>

        {/* Manage Products */}
        <section className="admin-manage-products">

          <div className="admin-manage-heading">
            <span>OLIVÉ COLLECTION</span>

            <h2>Manage Products</h2>

            <p>View and manage your store products.</p>
          </div>

          {/* Search and Category Filter */}
          <div className="admin-product-filters">

            <div className="admin-search-box">
              <input
                type="text"
                placeholder="Search products by name or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="admin-category-filter">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Home Decor">Home & Living</option>
                <option value="Bags & Accessories">Bags & Accessories</option>
                <option value="Tech & Gadgets">Tech & Gadgets</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Women's Fashion">Women's Fashion</option>
                <option value="Men's Fashion">Men's Fashion</option>
              </select>
            </div>

            <button
              type="button"
              className="admin-clear-filters"
              onClick={clearFilters}
            >
              Clear Filters
            </button>

          </div>

          {/* Product Count */}
          {!productsLoading && products.length > 0 && (
            <p className="admin-product-count">
              Showing <strong>{filteredProducts.length}</strong> of{" "}
              <strong>{products.length}</strong> products
            </p>
          )}

          {/* Loading */}
          {productsLoading && (
            <p className="admin-products-loading">
              Loading products...
            </p>
          )}

          {/* Empty Products */}
          {!productsLoading && products.length === 0 && (
            <p className="admin-products-empty">
              No products available.
            </p>
          )}

          {/* No Search Results */}
          {!productsLoading &&
            products.length > 0 &&
            filteredProducts.length === 0 && (
              <p className="admin-products-empty">
                No matching products found.
              </p>
            )}

          {/* Product Grid */}
          {!productsLoading && filteredProducts.length > 0 && (
            <div className="admin-manage-grid">

              {filteredProducts.map((product) => {
                const discount = getDiscount(product);
                const stockStatus = getStockStatus(product.stock);

                return (
                  <article
                    className="admin-manage-card"
                    key={product._id}
                  >

                    {/* Product Image */}
                    <div className="admin-product-image-wrapper">

                      <img
                        src={product.image || "/placeholder.png"}
                        alt={product.name}
                        className="admin-manage-image"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/placeholder.png";
                        }}
                      />

<div className="admin-product-badges">

  {discount > 0 && (
    <span className="admin-offer-badge">
      {discount}% OFF
    </span>
  )}

  {product.isNewArrival ? (
    <span className="admin-new-badge">
      NEW ARRIVAL
    </span>
  ) : product.isBestSeller ? (
    <span className="admin-bestseller-badge">
      BEST SELLER
    </span>
  ) : null}

</div>

                    </div>

                    {/* Product Information */}
                    <div className="admin-manage-info">

                      <h3>{product.name}</h3>

                      <p className="admin-manage-category">
                        {product.category}
                        {product.subcategory
                          ? ` / ${product.subcategory}`
                          : ""}
                      </p>

                      {/* Original Price and Offer Price */}
                      <div className="admin-manage-prices">

                        {discount > 0 ? (
                          <>
                            <div className="admin-price-item">
                              <small>Offer Price</small>

                              <strong className="admin-offer-price">
                                Rs. {formatPrice(product.offerPrice)}
                              </strong>
                            </div>

                            <div className="admin-price-item">
                              <small>Original Price</small>

                              <span className="admin-original-price">
                                Rs. {formatPrice(product.price)}
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="admin-price-item">
                            <small>Original Price</small>

                            <strong>
                              Rs. {formatPrice(product.price)}
                            </strong>
                          </div>
                        )}

                      </div>

                      {/* Available Sizes and Colours */}
                      {product.sizes?.length > 0 && (
                        <p className="admin-product-variants">
                          <strong>Sizes:</strong>{" "}
                          {product.sizes.join(", ")}
                        </p>
                      )}

                      {product.colours?.length > 0 && (
                        <p className="admin-product-variants">
                          <strong>Colours:</strong>{" "}
                          {product.colours.join(", ")}
                        </p>
                      )}

                      {/* Customer Rating */}
                      <div className="admin-product-rating">
                        <span>★</span>

                        <strong>
                          {Number(product.rating || 0).toFixed(1)}
                        </strong>

                        <small>
                          ({product.reviewCount || 0} reviews)
                        </small>
                      </div>

                      {/* Stock Status */}
                      <div className="admin-stock-information">

                        <span className="admin-stock-quantity">
                          Stock: {product.stock}
                        </span>

                        <span
                          className={`admin-stock-status ${stockStatus.className}`}
                        >
                          {stockStatus.label}
                        </span>

                      </div>

                      {/* Edit and Delete Buttons */}
                      <div className="admin-manage-buttons">

                        <button
                          type="button"
                          className="admin-edit-button"
                          onClick={() => handleEdit(product)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="admin-delete-button"
                          onClick={() =>
                            handleDelete(product._id, product.name)
                          }
                          disabled={deletingId === product._id}
                        >
                          {deletingId === product._id
                            ? "Deleting..."
                            : "Delete"}
                        </button>

                      </div>

                    </div>
                  </article>
                );
              })}

            </div>
          )}

        </section>
      </div>
    </main>
  );
}

export default AdminProducts;
