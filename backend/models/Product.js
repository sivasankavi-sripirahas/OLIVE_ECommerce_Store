
import mongoose from "mongoose";

// Customer Review Schema
const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    comment: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
  },
  {
    timestamps: true,
  }
);

// Product Schema
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Product description is required"],
    },

    // Original Price
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: 0,
    },

    // Offer Price
    offerPrice: {
      type: Number,
      default: null,
      min: 0,
      validate: {
        validator: function (value) {
          return (
            value === null ||
            value === undefined ||
            value < this.price
          );
        },
        message: "Offer price must be lower than original price",
      },
    },

    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
    },

    subcategory: {
      type: String,
      default: "",
      trim: true,
    },

    image: {
      type: String,
      default: "",
    },

    // Available Stock
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    // Available Sizes
    sizes: {
      type: [String],
      default: [],
    },

    // Available Colours
    colours: {
      type: [String],
      default: [],
    },

    // New Arrival Badge
    isNewArrival: {
      type: Boolean,
      default: false,
    },

    // Best Seller Badge
    isBestSeller: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    // Customer Reviews
    reviews: {
      type: [reviewSchema],
      default: [],
    },

    // Average Star Rating
    rating: {
      type: Number,
      default: 0,
    },

    // Total Review Count
    reviewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Calculate Average Rating
productSchema.methods.calculateRating = function () {
  this.reviewCount = this.reviews.length;

  if (this.reviewCount === 0) {
    this.rating = 0;
  } else {
    const totalRating = this.reviews.reduce(
      (total, review) => total + review.rating,
      0
    );

    this.rating = Number(
      (totalRating / this.reviewCount).toFixed(1)
    );
  }
};

// Calculate Discount Percentage
productSchema.virtual("discountPercentage").get(function () {
  if (this.offerPrice !== null && this.offerPrice < this.price) {
    return Math.round(
      ((this.price - this.offerPrice) / this.price) * 100
    );
  }

  return 0;
});

// Include virtual fields in JSON
productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

const Product = mongoose.model("Product", productSchema);

export default Product;
