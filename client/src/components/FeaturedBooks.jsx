import { useState } from "react";
import { sampleBooks } from "../data/books";
import BookCard from "./BookCard";

const filters = [
  { id: "all", label: "All" },
  { id: "new", label: "New Arrivals" },
  { id: "discount", label: "Best Deals" },
  { id: "popular", label: "Most Popular" },
];

export default function FeaturedBooks({ onBookClick }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(8);

  const filteredBooks =
    activeFilter === "all"
      ? sampleBooks
      : sampleBooks.filter((b) => b.tag === activeFilter);

  const visibleBooks = filteredBooks.slice(0, visibleCount);

  return (
    <section id="browse" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-[#2C1810] mb-1">
              Featured Books
              <span className="block w-16 h-1 bg-gradient-to-r from-[#5A2B25] to-[#D4A76A] rounded mt-3"></span>
            </h2>
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => { setActiveFilter(f.id); setVisibleCount(8); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
                  activeFilter === f.id
                    ? "bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white border-transparent"
                    : "bg-[#F8F3ED] border-[#D7CEC5] text-[#7D6E63] hover:border-[#5A2B25] hover:text-[#5A2B25]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {visibleBooks.length === 0 ? (
          <div className="text-center py-20 text-[#7D6E63]">
            <i className="fas fa-book-open text-5xl mb-4 opacity-30"></i>
            <p className="text-lg">No books found for this filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {visibleBooks.map((book) => (
              <BookCard key={book.id} book={book} onClick={onBookClick} />
            ))}
          </div>
        )}

        {visibleCount < filteredBooks.length && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisibleCount((prev) => prev + 4)}
              className="px-8 py-3 border-2 border-[#5A2B25] text-[#5A2B25] rounded-lg font-medium hover:bg-[#5A2B25] hover:text-white transition-all duration-300"
            >
              Load More Books
            </button>
          </div>
        )}
      </div>
    </section>
  );
}