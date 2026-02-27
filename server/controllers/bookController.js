import Book from "../models/Book.js";
import User from "../models/User.js"; // needed for cart checks
import { validationResult, body, param, query } from "express-validator";

// ========================
// Constants (avoid magic strings)
// ========================
const ALLOWED_CATEGORIES = ["textbooks", "novels", "business", "romance", "academic", "fiction", "other"];
const ALLOWED_CONDITIONS = ["new", "like-new", "good", "fair"];
const ALLOWED_UPDATES = ["title", "author", "price", "condition", "description", "image", "tag", "stock"];
const DEFAULT_PAGE_LIMIT = 12;
const MAX_PAGE_LIMIT = 50;

// ========================
// Validation Rules (enhanced)
// ========================
export const createBookValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("author").trim().notEmpty().withMessage("Author is required"),
  body("category")
    .isIn(ALLOWED_CATEGORIES)
    .withMessage(`Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}`),
  body("price")
    .isFloat({ min: 1 })
    .withMessage("Price must be a number greater than 0"),
  body("condition")
    .isIn(ALLOWED_CONDITIONS)
    .withMessage(`Condition must be one of: ${ALLOWED_CONDITIONS.join(", ")}`),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("sellerContact")
    .trim()
    .notEmpty()
    .withMessage("Contact information is required")
    .isLength({ max: 200 })
    .withMessage("Contact info too long"),
  // Optional fields
  body("image").optional().isURL().withMessage("Image must be a valid URL"),
  body("tag").optional().trim().escape(),
  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer"),
];

export const updateBookValidation = [
  param("id").isMongoId().withMessage("Valid book ID is required"),
  body("price")
    .optional()
    .isFloat({ min: 1 })
    .withMessage("Price must be greater than 0"),
  body("condition")
    .optional()
    .isIn(ALLOWED_CONDITIONS)
    .withMessage(`Condition must be one of: ${ALLOWED_CONDITIONS.join(", ")}`),
  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be 0 or more"),
  body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
  body("author").optional().trim().notEmpty().withMessage("Author cannot be empty"),
  body("description").optional().trim().notEmpty().withMessage("Description cannot be empty"),
  body("image").optional().isURL().withMessage("Image must be a valid URL"),
  body("tag").optional().trim().escape(),
];

export const bookIdValidation = [
  param("id").isMongoId().withMessage("Valid book ID is required"),
];

export const getAllBooksValidation = [
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be a positive integer"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: MAX_PAGE_LIMIT })
    .withMessage(`Limit must be between 1 and ${MAX_PAGE_LIMIT}`),
  query("minPrice").optional().isFloat({ min: 0 }).withMessage("Min price must be a non-negative number"),
  query("maxPrice").optional().isFloat({ min: 0 }).withMessage("Max price must be a non-negative number"),
  query("category")
    .optional()
    .isIn(ALLOWED_CATEGORIES)
    .withMessage(`Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}`),
  query("condition")
    .optional()
    .isIn(ALLOWED_CONDITIONS)
    .withMessage(`Condition must be one of: ${ALLOWED_CONDITIONS.join(", ")}`),
  query("sortBy").optional().isIn(["createdAt", "price", "title"]).withMessage("Invalid sort field"),
  query("order").optional().isIn(["asc", "desc"]).withMessage("Order must be 'asc' or 'desc'"),
];

// ========================
// GET All Books (with enhanced filtering & security)
// ========================
export async function getAllBooks(req, res, next) {
  try {
    // Validate query parameters
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      category,
      q,
      tag,
      condition,
      minPrice,
      maxPrice,
      page = 1,
      limit = DEFAULT_PAGE_LIMIT,
      sortBy = "createdAt",
      order = "desc",
    } = req.query;

    // Build filter
    const filter = { isSold: false };

    if (category) filter.category = category;
    if (tag) filter.tag = tag;
    if (condition) filter.condition = condition;

    // Price range filter (ensure min <= max)
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
      if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
        return res.status(400).json({ message: "minPrice cannot be greater than maxPrice" });
      }
    }

    // Full-text search (requires text index on title, author, description)
    if (q) {
      filter.$text = { $search: q };
    }

    // Pagination: ensure numbers and within bounds
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(MAX_PAGE_LIMIT, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    const sortOrder = order === "asc" ? 1 : -1;
    const sort = { [sortBy]: sortOrder };

    // If using text search, add relevance sorting
    if (q) {
      sort.score = { $meta: "textScore" };
    }

    const [books, total] = await Promise.all([
      Book.find(filter)
        .select("-sellerContact") // hide sellerContact from public listings
        .skip(skip)
        .limit(limitNum)
        .sort(sort)
        .populate("seller", "name") // only expose seller name, not email
        .lean(), // use lean for better performance
      Book.countDocuments(filter),
    ]);

    res.json({
      books,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      limit: limitNum,
    });
  } catch (err) {
    next(err);
  }
}

// ========================
// GET Single Book (with seller contact for authorized users)
// ========================
export async function getBookById(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const book = await Book.findById(req.params.id)
      .populate("seller", "name email"); // include email only for owner? We'll handle later

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // If the requesting user is not the seller, hide sensitive sellerContact
    const isOwner = req.user && book.seller._id.toString() === req.user._id.toString();
    const bookObj = book.toObject();
    if (!isOwner) {
      delete bookObj.sellerContact;
      // Optionally remove seller email
      if (bookObj.seller) delete bookObj.seller.email;
    }

    res.json(bookObj);
  } catch (err) {
    next(err);
  }
}

// ========================
// CREATE Book
// ========================
export async function createBook(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      title,
      author,
      category,
      price,
      condition,
      description,
      image,
      sellerContact,
      tag,
      stock = 1,
    } = req.body;

    // Ensure stock is at least 1 if not provided (default above)
    const finalStock = Math.max(0, parseInt(stock) || 0);

    const book = await Book.create({
      title,
      author,
      category,
      price,
      condition,
      description,
      image: image || "",
      seller: req.user._id,
      // sellerName is denormalized – consider removing if you always populate
      sellerName: req.user.name,
      sellerContact,
      tag: tag || "",
      stock: finalStock,
    });

    res.status(201).json({
      message: "Book listed successfully",
      book,
    });
  } catch (err) {
    next(err);
  }
}

// ========================
// UPDATE Book (with additional checks)
// ========================
export async function updateBook(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Only owner can update
    if (book.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this listing" });
    }

    // Apply allowed updates
    ALLOWED_UPDATES.forEach((field) => {
      if (req.body[field] !== undefined) {
        book[field] = req.body[field];
      }
    });

    // If stock is updated, ensure it's not negative
    if (req.body.stock !== undefined && book.stock < 0) {
      return res.status(400).json({ message: "Stock cannot be negative" });
    }

    await book.save();

    res.json({
      message: "Book updated successfully",
      book,
    });
  } catch (err) {
    next(err);
  }
}

// ========================
// DELETE Book (prevent deletion if in active carts)
// ========================
export async function deleteBook(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Only owner can delete
    if (book.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to delete this listing" });
    }

    // Optional: Check if book is in any user's cart (to prevent orphaned references)
    const usersWithBookInCart = await User.exists({ "cart.book": book._id });
    if (usersWithBookInCart) {
      return res.status(409).json({
        message: "Cannot delete book because it is in some users' carts. Mark as sold instead.",
      });
    }

    // Instead of hard delete, consider soft delete by setting isSold = true
    // book.isSold = true; await book.save();
    // But if you want hard delete:
    await book.deleteOne();

    res.json({ message: "Book listing removed successfully" });
  } catch (err) {
    next(err);
  }
}

// ========================
// GET My Listings (with pagination)
// ========================
export async function getMyListings(req, res, next) {
  try {
    const { page = 1, limit = DEFAULT_PAGE_LIMIT } = req.query;
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(MAX_PAGE_LIMIT, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [books, total] = await Promise.all([
      Book.find({ seller: req.user._id })
        .skip(skip)
        .limit(limitNum)
        .sort({ createdAt: -1 })
        .lean(),
      Book.countDocuments({ seller: req.user._id }),
    ]);

    res.json({
      books,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      limit: limitNum,
    });
  } catch (err) {
    next(err);
  }
}

// ========================
// MARK BOOK AS SOLD (optional endpoint)
// ========================
export async function markAsSold(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (book.isSold) {
      return res.status(400).json({ message: "Book already marked as sold" });
    }

    book.isSold = true;
    await book.save();

    res.json({ message: "Book marked as sold" });
  } catch (err) {
    next(err);
  }
}