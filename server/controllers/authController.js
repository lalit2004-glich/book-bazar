import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { validationResult, body } from "express-validator"; // for input validation

// ========================
// Helper: Generate JWT
// ========================
function generateToken(id) {
  // Ensure JWT secret is always set (fail fast if missing in production)
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }
  return jwt.sign({ id }, secret, { expiresIn: "7d" });
}

// ========================
// Validation rules (can be imported and used in routes)
// ========================
export const registerValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage("Password must contain at least one uppercase, one lowercase, one number, and one special character"),
  body("userType").optional().isIn(["buyer", "seller", "admin"]).withMessage("Invalid user type"),
];

export const loginValidation = [
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

// ========================
// Register Controller
// ========================
export async function register(req, res, next) {
  try {
    // 1. Validate input using express-validator
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, userType = "buyer" } = req.body;

    // 2. Check for existing user (case-insensitive email)
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // 3. Create user (password hashing is handled by the model)
    const user = await User.create({
      name,
      email: email.toLowerCase(), // store email consistently
      password,
      userType,
    });

    // 4. Generate token
    const token = generateToken(user._id);

    // 5. Send response (excluding sensitive data)
    res.status(201).json({
      message: "Account created successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (err) {
    // Pass error to Express error handler (centralized)
    next(err);
  }
}

// ========================
// Login Controller
// ========================
export async function login(req, res, next) {
  try {
    // 1. Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // 2. Find user by email (case-insensitive)
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      // Use generic message to avoid user enumeration
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 3. Check password (comparePassword should be a method on user schema)
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 4. Generate token
    const token = generateToken(user._id);

    // 5. Send response
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (err) {
    next(err);
  }
}