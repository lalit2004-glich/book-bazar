import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto"; // for generating reset tokens

const userSchema = new mongoose.Schema(
  {
    // Core fields
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [50, "Name cannot exceed 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email address",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      select: false, // exclude by default in queries
    },
    userType: {
      type: String,
      enum: ["buyer", "seller", "both"],
      default: "buyer",
    },
    avatar: {
      type: String,
      default: "",
    },

    // Shopping cart (embedded for simplicity)
    cart: [
      {
        book: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Book",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
          default: 1,
        },
      },
    ],

    // Account status & security
    isActive: {
      type: Boolean,
      default: true,
    },
    refreshToken: {
      type: String,
      select: false, // hide from normal queries
    },
    passwordResetToken: String,
    passwordResetExpires: Date,

    // Optional contact info (useful for sellers)
    phone: {
      type: String,
      trim: true,
      match: [/^\+?[1-9]\d{1,14}$/, "Please provide a valid phone number"],
    },
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String,
    },

    // Metadata
    lastLogin: Date,
  },
  {
    timestamps: true, // adds createdAt and updatedAt
    toJSON: { virtuals: true }, // include virtuals when converting to JSON
    toObject: { virtuals: true },
  }
);

// ========================
// Indexes for performance
// ========================
userSchema.index({ email: 1 });
userSchema.index({ "cart.book": 1 }); // for cart lookups

// ========================
// Virtual for full address (optional)
// ========================
userSchema.virtual("fullAddress").get(function () {
  if (!this.address) return "";
  const { street, city, state, zipCode, country } = this.address;
  return `${street ? street + ", " : ""}${city ? city + ", " : ""}${state ? state + " " : ""}${zipCode ? zipCode + ", " : ""}${country || ""}`.trim().replace(/,\s*$/, "");
});

// ========================
// Pre-save middleware: hash password
// ========================
userSchema.pre("save", async function (next) {
  // Only hash if password is modified (or new)
  if (!this.isModified("password")) return next();

  try {
    // Use bcrypt with cost factor 12 (good balance)
    this.password = await bcrypt.hash(this.password, 12);
    next();
  } catch (err) {
    next(err);
  }
});

// ========================
// Instance Methods
// ========================

// Compare candidate password with hashed password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Generate a password reset token (valid for 1 hour)
userSchema.methods.createPasswordResetToken = function () {
  // Generate a random token
  const resetToken = crypto.randomBytes(32).toString("hex");

  // Hash the token and store it in the database
  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  // Token expires in 1 hour
  this.passwordResetExpires = Date.now() + 3600000; // 1 hour

  return resetToken; // return plain token to send via email
};

// Check if the provided reset token is valid
userSchema.methods.isResetTokenValid = function (token) {
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  return (
    this.passwordResetToken === hashedToken &&
    this.passwordResetExpires > Date.now()
  );
};

// ========================
// Static Methods (optional)
// ========================

// Find user by email (case-insensitive)
userSchema.statics.findByEmail = function (email) {
  return this.findOne({ email: email.toLowerCase() });
};

// ========================
// Model
// ========================
const User = mongoose.model("User", userSchema);

export default User;