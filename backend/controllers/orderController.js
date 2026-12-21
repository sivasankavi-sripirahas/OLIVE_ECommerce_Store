
import Order from "../models/Order.js";
import Product from "../models/Product.js";

// Create New Order
export const createOrder = async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    if (!Array.isArray(orderItems) || orderItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No order items provided",
      });
    }

    if (
      !shippingAddress?.fullName ||
      !shippingAddress?.address ||
      !shippingAddress?.city ||
      !shippingAddress?.postalCode ||
      !shippingAddress?.phone
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide complete shipping details",
      });
    }

    let totalAmount = 0;
    const validatedItems = [];

    // Validate each order item
    for (const item of orderItems) {
      const product = await Product.findById(item.product);

      if (!product || !product.isActive) {
        return res.status(404).json({
          success: false,
          message: "One or more products are unavailable",
        });
      }

      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({
          success: false,
          message: "Invalid product quantity",
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}`,
        });
      }

      // Selected Size and Colour
      const size = item.size || "";
      const colour = item.colour || "";

      // Validate selected size
      if (product.sizes?.length > 0) {
        if (!size || !product.sizes.includes(size)) {
          return res.status(400).json({
            success: false,
            message: `Please select a valid size for ${product.name}`,
          });
        }
      }

      // Validate selected colour
      if (product.colours?.length > 0) {
        if (!colour || !product.colours.includes(colour)) {
          return res.status(400).json({
            success: false,
            message: `Please select a valid colour for ${product.name}`,
          });
        }
      }

      // Apply Offer Price when available
      const originalPrice = Number(product.price);
      const offerPrice = Number(product.offerPrice);

      const finalPrice =
        offerPrice > 0 && offerPrice < originalPrice
          ? offerPrice
          : originalPrice;

      validatedItems.push({
        product: product._id,
        name: product.name,
        quantity,
        price: finalPrice,
        image: product.image,
        size,
        colour,
      });

      totalAmount += finalPrice * quantity;
    }

    // Reduce Product Stock
    for (const item of validatedItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    // Create Order
    const order = await Order.create({
      user: req.user._id,
      orderItems: validatedItems,
      shippingAddress,
      totalAmount,
      paymentMethod: paymentMethod || "Cash on Delivery",
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Logged-in User Orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("orderItems.product", "name image")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Orders (Admin)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Order Status (Admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const allowedStatuses = [
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.orderStatus = orderStatus;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
