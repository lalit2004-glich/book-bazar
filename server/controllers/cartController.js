import User from "../models/User.js";
import Book from "../models/Book.js"; // Needed to verify book existence and stock
import { validationResult, body, param } from "express-validator";

// ========================
// Validation Rules
// ========================
export const addToCartValidation = [
  body("bookId").isMongoId().withMessage("Valid book ID is required"),
  body("quantity")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Quantity must be a positive integer"),
];

export const updateQuantityValidation = [
  param("bookId").isMongoId().withMessage("Valid book ID is required"),
  body("quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity must be a positive integer"),
];

export const removeFromCartValidation = [
  param("bookId").isMongoId().withMessage("Valid book ID is required"),
];

// ========================
// GET Cart
// ========================
export async function getCart(req, res, next) {
  try {
    // Populate only necessary fields from the book (exclude sensitive or large data)
    const user = await User.findById(req.user._id).populate({
      path: "cart.book",
      select: "title price author coverImage stock", // adjust fields as needed
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Calculate total
    const total = user.cart.reduce((sum, item) => {
      // If book was deleted, handle gracefully (item.book may be null)
      if (!item.book) return sum;
      return sum + item.book.price * item.quantity;
    }, 0);

    res.json({
      cart: user.cart,
      total,
    });
  } catch (err) {
    next(err);
  }
}

// ========================
// ADD to Cart
// ========================
export async function addToCart(req, res, next) {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { bookId, quantity = 1 } = req.body;

    // 1. Verify the book exists and is available
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Optional: check stock (if you have inventory)
    if (book.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    const user = await User.findById(req.user._id);

    // Find existing cart item
    const existingItem = user.cart.find(
      (item) => item.book.toString() === bookId
    );

    if (existingItem) {
      // Check if new total quantity exceeds stock
      const newQuantity = existingItem.quantity + quantity;
      if (book.stock < newQuantity) {
        return res.status(400).json({
          message: `Cannot add ${quantity} more. Only ${book.stock} available in stock.`,
        });
      }
      existingItem.quantity = newQuantity;
    } else {
      user.cart.push({ book: bookId, quantity });
    }

    await user.save();

    // Return updated cart (populated for convenience)
    await user.populate({
      path: "cart.book",
      select: "title price author coverImage stock",
    });

    res.json({ message: "Book added to cart", cart: user.cart });
  } catch (err) {
    next(err);
  }
}

// ========================
// REMOVE from Cart
// ========================
export async function removeFromCart(req, res, next) {
  try {
    // Validate param
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { bookId } = req.params;

    const user = await User.findById(req.user._id);

    // Check if item exists before removal (optional, but good for feedback)
    const itemExists = user.cart.some((item) => item.book.toString() === bookId);
    if (!itemExists) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    user.cart = user.cart.filter((item) => item.book.toString() !== bookId);
    await user.save();

    res.json({ message: "Book removed from cart", cart: user.cart });
  } catch (err) {
    next(err);
  }
}

// ========================
// UPDATE Quantity
// ========================
export async function updateQuantity(req, res, next) {
  try {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { bookId } = req.params;
    const { quantity } = req.body;

    const user = await User.findById(req.user._id);
    const item = user.cart.find((item) => item.book.toString() === bookId);

    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    // Verify book still exists and has enough stock
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book no longer exists" });
    }
    if (book.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    item.quantity = quantity;
    await user.save();

    // Populate for response
    await user.populate({
      path: "cart.book",
      select: "title price author coverImage stock",
    });

    res.json({ message: "Quantity updated", cart: user.cart });
  } catch (err) {
    next(err);
  }
}

// ========================
// CHECKOUT
// ========================
export async function checkout(req, res, next) {
  try {
    const user = await User.findById(req.user._id).populate("cart.book");

    if (!user.cart || user.cart.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Validate that all books still exist and have sufficient stock
    const outOfStockItems = [];
    for (const item of user.cart) {
      if (!item.book) {
        outOfStockItems.push({ bookId: item.book?._id, reason: "Book not found" });
      } else if (item.book.stock < item.quantity) {
        outOfStockItems.push({
          bookId: item.book._id,
          title: item.book.title,
          requested: item.quantity,
          available: item.book.stock,
        });
      }
    }

    if (outOfStockItems.length > 0) {
      return res.status(400).json({
        message: "Some items are no longer available in requested quantity",
        issues: outOfStockItems,
      });
    }

    // Calculate total
    const total = user.cart.reduce((sum, item) => {
      return sum + item.book.price * item.quantity;
    }, 0);

    // --- Create an Order (assuming you have an Order model) ---
    // const order = await Order.create({
    //   user: user._id,
    //   items: user.cart.map(item => ({
    //     book: item.book._id,
    //     quantity: item.quantity,
    //     price: item.book.price,
    //   })),
    //   total,
    //   status: 'pending',
    // });

    // --- Reduce stock for each book (optional) ---
    // for (const item of user.cart) {
    //   await Book.findByIdAndUpdate(item.book._id, {
    //     $inc: { stock: -item.quantity }
    //   });
    // }

    // Clear cart
    user.cart = [];
    await user.save();

    res.json({
      message: "Order placed successfully!",
      orderId: "ORD-" + Date.now(), // Replace with actual order ID if you create one
      total,
    });
  } catch (err) {
    next(err);
  }
}