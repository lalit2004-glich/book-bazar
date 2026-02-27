import { useCart } from "../../context/CartContext";

const conditionBadge = {
  new: "bg-green-100 text-green-700",
  "like-new": "bg-blue-100 text-blue-700",
  good: "bg-yellow-100 text-yellow-700",
  fair: "bg-orange-100 text-orange-700",
};

export default function BookDetailsModal({ book, onClose }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(book);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-[#D7CEC5]">
          <h3 className="text-xl font-bold text-[#2C1810] line-clamp-1">{book.title}</h3>
          <button onClick={onClose} className="text-[#7D6E63] hover:text-[#5A2B25] text-xl">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="p-6 flex flex-col md:flex-row gap-6">
          <div className="flex-shrink-0">
            <img
              src={book.image}
              alt={book.title}
              className="w-48 h-56 object-cover rounded-xl shadow-md mx-auto"
            />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${conditionBadge[book.condition]}`}>
                {book.condition}
              </span>
              <span className="px-3 py-1 bg-[#F8F3ED] text-[#8B7355] rounded-full text-xs font-semibold capitalize">
                {book.category}
              </span>
            </div>

            <p className="text-[#7D6E63] mb-1">
              by <span className="font-medium text-[#2C1810]">{book.author}</span>
            </p>

            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <i
                  key={star}
                  className={`fas fa-star text-sm ${
                    star <= Math.floor(book.rating) ? "text-[#D4A76A]" : "text-[#D7CEC5]"
                  }`}
                ></i>
              ))}
              <span className="text-sm text-[#7D6E63] ml-1">{book.rating}/5</span>
            </div>

            <p className="text-[#7D6E63] text-sm mb-4">{book.description}</p>

            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div className="bg-[#F8F3ED] p-3 rounded-lg">
                <p className="text-[#7D6E63] text-xs mb-1">Seller</p>
                <p className="font-medium text-[#2C1810]">{book.seller}</p>
              </div>
              <div className="bg-[#F8F3ED] p-3 rounded-lg">
                <p className="text-[#7D6E63] text-xs mb-1">Stock</p>
                <p className="font-medium text-[#2C1810]">{book.stock} available</p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-3xl font-bold text-[#5A2B25]">₹{book.price}</span>
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="px-4 py-2 border-2 border-[#5A2B25] text-[#5A2B25] rounded-lg font-medium hover:bg-[#5A2B25] hover:text-white transition-all"
                >
                  Close
                </button>
                <button
                  onClick={handleAddToCart}
                  className="px-4 py-2 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white rounded-lg font-medium hover:from-[#4A1F1B] hover:to-[#5A2B25] transition-all"
                >
                  <i className="fas fa-cart-plus mr-1"></i> Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}