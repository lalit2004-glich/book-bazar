import { categories } from "../data/books";

export default function Categories() {
  return (
    <section id="categories" className="py-20 bg-[#F8F3ED]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-[#2C1810] mb-2 relative">
          Browse by Category
          <span className="block w-16 h-1 bg-gradient-to-r from-[#5A2B25] to-[#D4A76A] rounded mx-auto mt-3"></span>
        </h2>
        <p className="text-center text-[#7D6E63] mb-12 mt-4">Find books in your favorite genres</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-xl p-5 text-center shadow-sm border border-[#D7CEC5] cursor-pointer
                         hover:shadow-lg hover:-translate-y-1 hover:border-[#5A2B25] transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <i className={`fas ${cat.icon} text-white text-xl`}></i>
              </div>
              <h3 className="font-semibold text-[#2C1810] text-sm mb-1">{cat.label}</h3>
              <p className="text-[#7D6E63] text-xs mb-2">{cat.desc}</p>
              <span className="text-xs text-[#D4A76A] font-medium">{cat.count} books</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}