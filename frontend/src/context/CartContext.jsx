
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem("oliveStoreCart");
      const parsedCart = savedCart ? JSON.parse(savedCart) : [];

      // Support existing cart items
      return parsedCart.map((item) => ({
        ...item,
        cartItemId:
          item.cartItemId ||
          `${item._id}_${item.selectedSize || "no-size"}_${item.selectedColour || "no-colour"}`,
      }));
    } catch {
      return [];
    }
  });

  // Save cart in localStorage
  useEffect(() => {
    localStorage.setItem("oliveStoreCart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Generate unique variant ID
  const getCartItemId = (productId, size, colour) => {
    return `${productId}_${size || "no-size"}_${colour || "no-colour"}`;
  };

  // Add product to cart
  const addToCart = (product, quantity = 1, options = {}) => {
    const selectedSize = options.size || "";
    const selectedColour = options.colour || "";

    const cartItemId = getCartItemId(
      product._id,
      selectedSize,
      selectedColour
    );

    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) =>
          (item.cartItemId ||
            getCartItemId(
              item._id,
              item.selectedSize,
              item.selectedColour
            )) === cartItemId
      );

      const availableStock = Math.max(
        0,
        Number(product.stock) || 0
      );

      const requestedQuantity = Math.max(
        1,
        Number(quantity) || 1
      );

      if (existingItem) {
        return previousItems.map((item) => {
          const itemId =
            item.cartItemId ||
            getCartItemId(
              item._id,
              item.selectedSize,
              item.selectedColour
            );

          if (itemId !== cartItemId) return item;

          return {
            ...item,
            quantity: Math.min(
              item.quantity + requestedQuantity,
              availableStock
            ),
          };
        });
      }

      if (availableStock < 1) return previousItems;

      return [
        ...previousItems,
        {
          ...product,
          cartItemId,
          selectedSize,
          selectedColour,
          quantity: Math.min(
            requestedQuantity,
            availableStock
          ),
        },
      ];
    });
  };

  // Update product quantity
  const updateQuantity = (cartItemId, quantity) => {
    setCartItems((previousItems) =>
      previousItems.map((item) => {
        const itemId =
          item.cartItemId ||
          getCartItemId(
            item._id,
            item.selectedSize,
            item.selectedColour
          );

        if (itemId !== cartItemId) return item;

        return {
          ...item,
          quantity: Math.max(
            1,
            Math.min(
              Number(quantity) || 1,
              Number(item.stock) || 1
            )
          ),
        };
      })
    );
  };

  // Remove product from cart
  const removeFromCart = (cartItemId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => {
        const itemId =
          item.cartItemId ||
          getCartItemId(
            item._id,
            item.selectedSize,
            item.selectedColour
          );

        return itemId !== cartItemId;
      })
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Total number of products
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total cart price
  const cartTotal = cartItems.reduce(
    (total, item) => {
      const originalPrice = Number(item.price) || 0;
      const offerPrice = Number(item.offerPrice);

      const hasOffer =
        item.offerPrice !== null &&
        item.offerPrice !== undefined &&
        item.offerPrice !== "" &&
        offerPrice > 0 &&
        offerPrice < originalPrice;

      const finalPrice = hasOffer
        ? offerPrice
        : originalPrice;

      return total + finalPrice * item.quantity;
    },
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
