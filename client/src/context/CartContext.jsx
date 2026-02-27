import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(book) {
    setCart(function(prev) {
      const existing = prev.find(function(item) {
        return item.id === book.id;
      });
      if (existing) {
        return prev.map(function(item) {
          if (item.id === book.id) {
            return { ...item, quantity: item.quantity + 1 };
          }
          return item;
        });
      }
      return [...prev, { ...book, quantity: 1 }];
    });
  }

  function removeFromCart(bookId) {
    setCart(function(prev) {
      return prev.filter(function(item) {
        return item.id !== bookId;
      });
    });
  }

  function updateQuantity(bookId, quantity) {
    if (quantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    setCart(function(prev) {
      return prev.map(function(item) {
        if (item.id === bookId) {
          return { ...item, quantity: quantity };
        }
        return item;
      });
    });
  }

  function clearCart() {
    setCart([]);
  }

  const cartTotal = cart.reduce(function(sum, item) {
    return sum + item.price * item.quantity;
  }, 0);

  const cartCount = cart.reduce(function(sum, item) {
    return sum + item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}