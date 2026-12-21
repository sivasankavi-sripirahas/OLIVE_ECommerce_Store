
import Product from "../models/Product.js";

// Get All Products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Product (Admin)
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      offerPrice,
      category,
      subcategory,
      image,
      stock,
      isNewArrival,
      isBestSeller,
      sizes,
      colours,
    } = req.body;

    if (!name || !description || price === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required product fields",
      });
    }

    const originalPrice = Number(price);

    const discountPrice =
      offerPrice === "" || offerPrice === null || offerPrice === undefined
        ? null
        : Number(offerPrice);

    if (!Number.isFinite(originalPrice) || originalPrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid product price",
      });
    }

    if (
      discountPrice !== null &&
      (!Number.isFinite(discountPrice) ||
        discountPrice < 0 ||
        discountPrice >= originalPrice)
    ) {
      return res.status(400).json({
        success: false,
        message: "Offer price must be lower than original price",
      });
    }

    const product = await Product.create({
      name,
      description,
      price: originalPrice,
      offerPrice: discountPrice,
      category,
      subcategory: subcategory || "",
      image,
      stock: stock === undefined ? 0 : Number(stock),
      isNewArrival: Boolean(isNewArrival),
      isBestSeller: Boolean(isBestSeller),

      // Sizes and Colours
      sizes: Array.isArray(sizes) ? sizes : [],
      colours: Array.isArray(colours) ? colours : [],
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Product (Admin)
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const allowedFields = [
      "name",
      "description",
      "category",
      "subcategory",
      "image",
      "stock",
      "isActive",
      "isNewArrival",
      "isBestSeller",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    // Update Sizes
    if (req.body.sizes !== undefined) {
      product.sizes = Array.isArray(req.body.sizes)
        ? req.body.sizes
        : [];
    }

    // Update Colours
    if (req.body.colours !== undefined) {
      product.colours = Array.isArray(req.body.colours)
        ? req.body.colours
        : [];
    }

    // Update Price
    if (req.body.price !== undefined) {
      const newPrice = Number(req.body.price);

      if (!Number.isFinite(newPrice) || newPrice < 0) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid product price",
        });
      }

      product.price = newPrice;
    }

    // Update Offer Price
    if (req.body.offerPrice !== undefined) {
      const newOfferPrice =
        req.body.offerPrice === "" || req.body.offerPrice === null
          ? null
          : Number(req.body.offerPrice);

      if (
        newOfferPrice !== null &&
        (!Number.isFinite(newOfferPrice) ||
          newOfferPrice < 0 ||
          newOfferPrice >= product.price)
      ) {
        return res.status(400).json({
          success: false,
          message: "Offer price must be lower than original price",
        });
      }

      product.offerPrice = newOfferPrice;
    }

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Product (Admin)
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add or Update Product Review (Logged-in User)
export const addProductReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    if (
      rating === undefined ||
      rating === null ||
      rating === "" ||
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a rating between 1 and 5",
      });
    }

    if (!comment || !comment.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please write your review",
      });
    }

    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const userId = req.user._id;

    const existingReview = product.reviews.find(
      (review) => review.user.toString() === userId.toString()
    );

    if (existingReview) {
      existingReview.rating = Number(rating);
      existingReview.comment = comment.trim();
    } else {
      product.reviews.push({
        user: userId,
        name: req.user.name,
        rating: Number(rating),
        comment: comment.trim(),
      });
    }

    product.calculateRating();

    await product.save();

    res.status(201).json({
      success: true,
      message: existingReview
        ? "Review updated successfully"
        : "Review submitted successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
