import { useCart } from "../context/CartContext";

const conditionColors = {
  new: "bg-green-100 text-green-700",
  "like-new": "bg-blue-100 text-blue-700",
  good: "bg-yellow-100 text-yellow-700",
  fair: "bg-orange-100 text-orange-700",
};

export default function BookCard({ book, onClick }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(book);
  };

  return (
    <div
      onClick={() => onClick(book)}
      className="bg-white rounded-xl overflow-hidden shadow-sm border border-[#D7CEC5] cursor-pointer
                 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/400x300?text=BookBazar";
          }}
        />
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${conditionColors[book.condition] || "bg-gray-100 text-gray-600"}`}>
            {book.condition}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-[#2C1810] text-base leading-tight mb-1 line-clamp-1">{book.title}</h3>
        <p className="text-[#7D6E63] text-sm mb-1">by {book.author}</p>
        <p className="text-xs text-[#8B7355] mb-3">Seller: {book.seller}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <i
              key={star}
              className={`fas fa-star text-xs ${star <= Math.floor(book.rating) ? "text-[#D4A76A]" : "text-[#D7CEC5]"}`}
            ></i>
          ))}
          <span className="text-xs text-[#7D6E63] ml-1">({book.rating})</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-[#5A2B25]">₹{book.price}</span>
          <button
            onClick={handleAddToCart}
            className="px-3 py-2 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white text-sm rounded-lg
                       hover:from-[#4A1F1B] hover:to-[#5A2B25] transition-all active:scale-95"
          >
            <i className="fas fa-cart-plus mr-1"></i> Add
          </button>
        </div>
      </div>
    </div>
  );
}