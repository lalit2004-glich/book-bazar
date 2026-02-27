import { useState } from "react";

export default function Hero() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.set("q", searchTerm);
    if (category) params.set("category", category);
    // Scroll to books section
    document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    { value: "500+", label: "Books Available" },
    { value: "200+", label: "Active Sellers" },
    { value: "1000+", label: "Happy Students" },
  ];

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-[#5A2B25] via-[#6B3A33] to-[#8B7355] py-24 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#D4A76A] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#F8F3ED] rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Buy, Sell & Exchange Books
        </h2>
        <p className="text-[#D7CEC5] text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Connect with fellow students. Find textbooks, novels, and study materials at affordable prices.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3 max-w-3xl mx-auto bg-white rounded-xl p-2 shadow-2xl mb-12"
        >
          <input
            type="text"
            id="search"
            name="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for books, authors, ISBN..."
            className="flex-1 px-4 py-3 text-[#2C1810] outline-none rounded-lg text-base"
          />
          <select
            id="category"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-4 py-3 text-[#7D6E63] border-l border-[#D7CEC5] outline-none rounded-lg bg-white"
          >
            <option value="">All Categories</option>
            <option value="textbooks">Textbooks</option>
            <option value="novels">Novels</option>
            <option value="business">Business</option>
            <option value="romance">Romance</option>
            <option value="academic">Academic</option>
            <option value="fiction">Fiction</option>
          </select>
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white rounded-lg font-medium flex items-center gap-2 hover:from-[#4A1F1B] hover:to-[#5A2B25] transition-all"
          >
            <i className="fas fa-search"></i> Search
          </button>
        </form>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <h3 className="text-3xl font-bold text-[#D4A76A]">{stat.value}</h3>
              <p className="text-[#D7CEC5] text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}