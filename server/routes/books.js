import express from "express";
import {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getMyListings,
  markAsSold,
  createBookValidation,
  updateBookValidation,
  bookIdValidation,
  getAllBooksValidation,
} from "../controllers/bookController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// GET /api/books          — public: list/filter books
router.get("/", getAllBooksValidation, getAllBooks);

// GET /api/books/my       — protected: seller's own listings
router.get("/my", protect, getMyListings);

// GET /api/books/:id      — public (with optional auth for owner details)
router.get("/:id", bookIdValidation, getBookById);

// POST /api/books         — protected: create listing
router.post("/", protect, createBookValidation, createBook);

// PUT /api/books/:id      — protected: update listing
router.put("/:id", protect, updateBookValidation, updateBook);

// DELETE /api/books/:id   — protected: delete listing
router.delete("/:id", protect, bookIdValidation, deleteBook);

// PATCH /api/books/:id/sold — protected: mark as sold
router.patch("/:id/sold", protect, bookIdValidation, markAsSold);

export default router;