import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["textbooks", "novels", "business", "romance", "academic", "fiction", "other"],
    },
    price: { type: Number, required: true, min: 1 },
    condition: {
      type: String,
      required: true,
      enum: ["new", "like-new", "good", "fair"],
    },
    description: { type: String, required: true },
    image: { type: String, default: "" },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    sellerName: { type: String, required: true },
    sellerContact: { type: String, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    stock: { type: Number, default: 1, min: 0 },
    tag: { type: String, enum: ["new", "popular", "discount", ""], default: "" },
    isSold: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Text index for searching
bookSchema.index({ title: "text", author: "text", description: "text" });

const Book = mongoose.model("Book", bookSchema);
export default Book;