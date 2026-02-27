import { useState } from "react";

const initialForm = {
  title: "", author: "", category: "", price: "", condition: "",
  description: "", image: "", sellerName: "", sellerContact: "",
};

export default function SellBookModal({ onClose }) {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New book listing:", form);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-[#D7CEC5]">
          <h3 className="text-xl font-bold text-[#2C1810]">List Your Book for Sale</h3>
          <button onClick={onClose} className="text-[#7D6E63] hover:text-[#5A2B25] text-xl">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-check text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#2C1810] mb-2">Book Listed Successfully!</h3>
              <p className="text-[#7D6E63] mb-6">Your book has been listed for sale. (Demo mode)</p>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white rounded-xl font-medium"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-1">Book Title *</label>
                <input
                  name="title" required value={form.title} onChange={handleChange}
                  placeholder="Enter book title"
                  className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#2C1810] mb-1">Author *</label>
                  <input
                    name="author" required value={form.author} onChange={handleChange}
                    placeholder="Author name"
                    className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2C1810] mb-1">Category *</label>
                  <select
                    name="category" required value={form.category} onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25]"
                  >
                    <option value="">Select Category</option>
                    {["Textbooks", "Novels", "Business", "Romance", "Academic", "Fiction", "Other"].map((c) => (
                      <option key={c} value={c.toLowerCase()}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#2C1810] mb-1">Price (₹) *</label>
                  <input
                    name="price" type="number" required min="1" value={form.price} onChange={handleChange}
                    placeholder="499"
                    className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2C1810] mb-1">Condition *</label>
                  <select
                    name="condition" required value={form.condition} onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25]"
                  >
                    <option value="">Select Condition</option>
                    <option value="new">New</option>
                    <option value="like-new">Like New</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-1">Description *</label>
                <textarea
                  name="description" required rows={3} value={form.description} onChange={handleChange}
                  placeholder="Describe your book's condition, edition, special features..."
                  className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-1">Book Image URL</label>
                <input
                  name="image" value={form.image} onChange={handleChange}
                  placeholder="Paste image URL (or leave blank for default)"
                  className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                />
                <p className="text-xs text-[#7D6E63] mt-1">You can upload to imgur.com and paste the link here</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#2C1810] mb-1">Your Name *</label>
                  <input
                    name="sellerName" required value={form.sellerName} onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2C1810] mb-1">Contact Info *</label>
                  <input
                    name="sellerContact" required value={form.sellerContact} onChange={handleChange}
                    placeholder="Phone/Email"
                    className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button" onClick={onClose}
                  className="flex-1 py-3 border-2 border-[#5A2B25] text-[#5A2B25] rounded-xl font-medium hover:bg-[#5A2B25] hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white rounded-xl font-medium hover:from-[#4A1F1B] hover:to-[#5A2B25] transition-all"
                >
                  List Book for Sale
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}