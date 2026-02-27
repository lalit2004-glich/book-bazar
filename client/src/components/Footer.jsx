export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const footerCols = [
    {
      title: "Get to Know Us",
      links: ["Home", "Categories", "Browse Books", "Sell Books", "About Us"],
    },
    {
      title: "Make Money with Us",
      links: ["Sell on BookBazar", "Become an Affiliate", "Advertise Your Books", "Fulfillment by BookBazar"],
    },
    {
      title: "Let Us Help You",
      links: ["Your Account", "Returns Centre", "100% Purchase Protection", "Help"],
    },
  ];

  const socialIcons = ["fa-facebook", "fa-instagram", "fa-twitter", "fa-linkedin"];

  return (
    <footer className="bg-[#2C1810] text-[#D7CEC5]">
      <div className="text-center py-3 border-b border-white/10">
        <button
          onClick={scrollToTop}
          className="text-sm text-[#D4A76A] hover:text-white transition-colors"
        >
          Back to top
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">

          <div>
            <h3 className="text-xl font-bold text-white mb-3">
              Book<span className="text-[#D4A76A]">Bazar</span>
            </h3>
            <p className="text-sm mb-4">
              Your trusted college book marketplace. Connecting readers since 2024.
            </p>
            <div className="flex gap-3">
              {socialIcons.map(function(icon) {
                return (
                  <a
                    key={icon}
                    href="#"
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4A76A] transition-colors"
                  >
                    <i className={"fab " + icon + " text-sm"}></i>
                  </a>
                );
              })}
            </div>
          </div>

          {footerCols.map(function(col) {
            return (
              <div key={col.title}>
                <h4 className="font-semibold text-white mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(function(link) {
                    return (
                      <li key={link}>
                        <a href="#" className="text-sm hover:text-[#D4A76A] transition-colors">
                          {link}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}

        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex gap-4 text-xs">
            <a href="#" className="hover:text-[#D4A76A] transition-colors">Conditions of Use</a>
            <a href="#" className="hover:text-[#D4A76A] transition-colors">Privacy Notice</a>
            <a href="#" className="hover:text-[#D4A76A] transition-colors">Internet-Based Ads</a>
          </div>
          <p className="text-xs text-center">
            2024 BookBazar. Made for College Placement Project.
          </p>
        </div>

      </div>
    </footer>
  );
}