import { useCart } from "../../context/CartContext";

export default function CartModal({ onClose }) {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  const handleCheckout = () => {
    alert("Demo: No actual purchase. Cart cleared!");
    clearCart();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-lg shadow-2xl flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-[#D7CEC5]">
          <h3 className="text-xl font-bold text-[#2C1810]">
            Your Shopping Cart
            {cart.length > 0 && (
              <span className="ml-2 text-sm font-normal text-[#7D6E63]">({cart.length} items)</span>
            )}
          </h3>
          <button onClick={onClose} className="text-[#7D6E63] hover:text-[#5A2B25] text-xl">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-[#7D6E63]">
              <i className="fas fa-shopping-cart text-5xl mb-4 opacity-30"></i>
              <p className="text-lg">Your cart is empty</p>
              <p className="text-sm mt-1">Browse books and add them to your cart</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 bg-[#F8F3ED] rounded-xl items-center"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-[#2C1810] text-sm line-clamp-1">{item.title}</h4>
                    <p className="text-[#7D6E63] text-xs">{item.author}</p>
                    <p className="text-[#5A2B25] font-bold mt-1">₹{item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 border border-[#D7CEC5] rounded-full flex items-center justify-center text-[#5A2B25] hover:bg-[#5A2B25] hover:text-white transition-colors"
                    >
                      -
                    </button>
                    <span className="w-6 text-center font-medium text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 border border-[#D7CEC5] rounded-full flex items-center justify-center text-[#5A2B25] hover:bg-[#5A2B25] hover:text-white transition-colors"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-1 text-[#A05252] hover:text-red-600 transition-colors"
                    >
                      <i className="fas fa-trash-alt text-sm"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-[#D7CEC5]">
            <div className="flex justify-between text-lg font-bold text-[#2C1810] mb-4">
              <span>Total:</span>
              <span className="text-[#5A2B25]">₹{cartTotal}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white rounded-xl font-medium hover:from-[#4A1F1B] hover:to-[#5A2B25] transition-all"
            >
              Proceed to Checkout
            </button>
            <p className="text-xs text-center text-[#7D6E63] mt-2">
              Demo: No actual purchase will be made.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}