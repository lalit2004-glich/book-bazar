import express from "express";
import {
    getCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    checkout,
    addToCartValidation,
    updateQuantityValidation,
    removeFromCartValidation,
} from "../controllers/cartController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// All cart routes require authentication
router.use(protect);

// GET /api/cart           — get current user's cart
router.get("/", getCart);

// POST /api/cart          — add a book to cart
router.post("/", addToCartValidation, addToCart);

// PUT /api/cart/:bookId   — update quantity of a cart item
router.put("/:bookId", updateQuantityValidation, updateQuantity);

// DELETE /api/cart/:bookId — remove a book from cart
router.delete("/:bookId", removeFromCartValidation, removeFromCart);

// POST /api/cart/checkout — place order and clear cart
router.post("/checkout", checkout);

export default router;
