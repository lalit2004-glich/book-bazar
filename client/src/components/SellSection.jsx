export default function SellSection({ onSellClick }) {
  const features = [
    { icon: "fa-upload", title: "Easy Listing", desc: "List your book in under 2 minutes" },
    { icon: "fa-rupee-sign", title: "Set Your Price", desc: "You decide how much to sell for" },
    { icon: "fa-handshake", title: "Connect Directly", desc: "Meet buyers from your college" },
  ];

  return (
    <section
      id="sell"
      className="py-20 bg-gradient-to-br from-[#2C1810] to-[#5A2B25] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A76A] opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">

          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white mb-3">
              Sell Your Books
            </h2>
            <span className="block w-16 h-1 bg-gradient-to-r from-[#D4A76A] to-[#8B7355] rounded mb-8"></span>
            <p className="text-[#D7CEC5] mb-8 text-lg">
              Turn your old books into cash. Easy listing, fast selling.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {features.map(function(f) {
                return (
                  <div key={f.title} className="text-center">
                    <div className="w-12 h-12 bg-[#D4A76A] rounded-xl flex items-center justify-center mx-auto mb-3">
                      <i className={"fas " + f.icon + " text-white text-lg"}></i>
                    </div>
                    <h4 className="text-white font-semibold text-sm mb-1">{f.title}</h4>
                    <p className="text-[#D7CEC5] text-xs">{f.desc}</p>
                  </div>
                );
              })}
            </div>

            <button
              onClick={onSellClick}
              className="px-8 py-4 bg-[#D4A76A] text-[#2C1810] rounded-xl font-bold text-lg hover:bg-[#c49058] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <i className="fas fa-plus-circle mr-2"></i>
              List a Book for Sale
            </button>
          </div>

          <div className="hidden lg:flex flex-1 items-center justify-center">
            <div className="w-72 h-72 bg-white/10 rounded-3xl flex items-center justify-center text-8xl">
              📚
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}