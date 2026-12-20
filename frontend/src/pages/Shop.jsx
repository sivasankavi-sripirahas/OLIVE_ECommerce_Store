
import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import API from "../services/api";
import ProductCard from "../components/ProductCard";
import oliveHeadphones from "../assets/olive-headphones.jpg";
import "./Shop.css";

const womenSubcategories = [
  "Dresses",
  "Tops",
  "Bottoms",
  "Jewellery",
  "Footwear",
];

const menSubcategories = [
  "Shirts",
  "T-Shirts",
  "Bottoms",
  "Jewellery",
  "Footwear",
];

const categories = [
  { label: "All Categories", value: "All" },
  { label: "Home & Living", value: "Home Decor" },
  { label: "Bags & Accessories", value: "Bags & Accessories" },
  { label: "Tech & Gadgets", value: "Tech & Gadgets" },
  { label: "Lifestyle", value: "Lifestyle" },
  { label: "Women's Fashion", value: "Women's Fashion" },
  { label: "Men's Fashion", value: "Men's Fashion" },
];

function Shop() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 8;

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "All";
  const selectedSubcategory =
    searchParams.get("subcategory") || "All";

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
  }, [searchParams]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedCategory, selectedSubcategory]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data.products || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleCategoryChange = (category) => {
    const params = new URLSearchParams(searchParams);

    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    params.delete("subcategory");
    setSearchParams(params);
    setCurrentPage(1);
  };

  const handleSubcategoryChange = (subcategory) => {
    if (
      selectedCategory !== "Women's Fashion" &&
      selectedCategory !== "Men's Fashion"
    ) {
      return;
    }

    const params = new URLSearchParams(searchParams);

    if (subcategory === "All") {
      params.delete("subcategory");
    } else {
      params.set("subcategory", subcategory);
    }

    setSearchParams(params);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);

    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    setSearchParams(params);
    setCurrentPage(1);
  };

  const filteredProducts = products.filter((product) => {
    const productName = (product.name || "").toLowerCase();
    const productCategory = product.category || "";

    const matchesSearch = productName.includes(
      search.trim().toLowerCase()
    );

    const matchesCategory =
      selectedCategory === "All" ||
      (selectedCategory === "Tech & Gadgets"
        ? ["Tech & Gadgets", "Electronics"].includes(productCategory)
        : productCategory === selectedCategory);

    const matchesSubcategory =
      selectedSubcategory === "All" ||
      product.subcategory === selectedSubcategory;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesSubcategory
    );
  });

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="shop-page">
      {/* Shop Header */}
      <section className="shop-header">
        <span>THE OLIVÉ COLLECTION</span>

        <h1>
          {search.trim()
            ? "Search Results"
            : selectedSubcategory !== "All"
            ? selectedSubcategory
            : selectedCategory === "All"
            ? "Shop All Products"
            : categories.find(
                (category) => category.value === selectedCategory
              )?.label || selectedCategory}
        </h1>

        <p>
          {search.trim()
            ? `Products matching "${search}"`
            : "Find thoughtful essentials for your everyday life."}
        </p>
      </section>

      <section className="shop-content">
        {/* Search and Category Filter */}
        <div className="shop-toolbar">
          <div className="shop-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) =>
                handleSearchChange(e.target.value)
              }
            />
          </div>

          <div className="shop-category-filter">
            <SlidersHorizontal size={17} />

            <select
              value={selectedCategory}
              onChange={(e) =>
                handleCategoryChange(e.target.value)
              }
            >
              {categories.map((category) => (
                <option
                  key={category.value}
                  value={category.value}
                >
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Women's Fashion Subcategories */}
        {selectedCategory === "Women's Fashion" && (
          <div className="shop-subcategory-section">
            <h2>Women's Fashion</h2>

            <div className="shop-subcategory-buttons">
              <button
                type="button"
                className={
                  selectedSubcategory === "All" ? "active" : ""
                }
                onClick={() => handleSubcategoryChange("All")}
              >
                All
              </button>

              {womenSubcategories.map((subcategory) => (
                <button
                  type="button"
                  key={subcategory}
                  className={
                    selectedSubcategory === subcategory
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    handleSubcategoryChange(subcategory)
                  }
                >
                  {subcategory}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Men's Fashion Subcategories */}
        {selectedCategory === "Men's Fashion" && (
          <div className="shop-subcategory-section">
            <h2>Men's Fashion</h2>

            <div className="shop-subcategory-buttons">
              <button
                type="button"
                className={
                  selectedSubcategory === "All" ? "active" : ""
                }
                onClick={() => handleSubcategoryChange("All")}
              >
                All
              </button>

              {menSubcategories.map((subcategory) => (
                <button
                  type="button"
                  key={subcategory}
                  className={
                    selectedSubcategory === subcategory
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    handleSubcategoryChange(subcategory)
                  }
                >
                  {subcategory}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <p className="shop-message">
            Loading products...
          </p>
        )}

        {/* Error */}
        {error && (
          <p className="shop-message shop-error">
            {error}
          </p>
        )}

        {/* No Products */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="shop-empty">
            <h2>No Products Found</h2>
            <p>Try another category or search term.</p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSearchParams({});
                setCurrentPage(1);
              }}
            >
              View All Products
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && currentProducts.length > 0 && (
          <>
            <div className="shop-product-grid">
              {currentProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  imageOverride={
                    product.name === "Wireless Headphones"
                      ? oliveHeadphones
                      : undefined
                  }
                />
              ))}
            </div>

            {/* Dynamic Pagination */}
            {totalPages > 1 && (
              <div className="shop-pagination">
                <button
                  type="button"
                  className="pagination-arrow"
                  disabled={currentPage === 1}
                  onClick={() =>
                    handlePageChange(currentPage - 1)
                  }
                >
                  Previous
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <button
                    type="button"
                    key={page}
                    className={
                      currentPage === page
                        ? "pagination-number active"
                        : "pagination-number"
                    }
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  className="pagination-arrow"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    handlePageChange(currentPage + 1)
                  }
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default Shop;
