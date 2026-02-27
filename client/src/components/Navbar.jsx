import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ onLoginClick, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { currentUser } = useAuth();

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Categories", href: "#categories" },
    { label: "Books", href: "#browse" },
    { label: "Sell Books", href: "#sell" },
    { label: "About", href: "#about" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b-2 border-[#6B3A33]">
      <div className="max-w-6xl mx-auto px-6">
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="logo">
            <h1 className="text-2xl font-bold text-[#5A2B25] leading-tight">
              Book<span className="text-[#D4A76A]">Bazar</span>
            </h1>
            <p className="text-xs text-[#7D6E63]">Your College Book Marketplace</p>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#7D6E63] hover:text-[#5A2B25] font-medium transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Nav Actions */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <span className="hidden md:block text-sm font-medium text-[#5A2B25]">
                Hi, {currentUser.name}
              </span>
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="hidden md:block px-4 py-2 border-2 border-[#5A2B25] text-[#5A2B25] rounded-lg font-medium hover:bg-[#5A2B25] hover:text-white transition-all duration-300"
                >
                  Login
                </button>
                <button
                  onClick={onLoginClick}
                  className="hidden md:block px-4 py-2 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white rounded-lg font-medium shadow-md hover:from-[#4A1F1B] hover:to-[#5A2B25] transition-all duration-300"
                >
                  Sign Up
                </button>
              </>
            )}

            {/* Cart Icon */}
            <button
              onClick={onCartClick}
              className="relative p-2 text-[#5A2B25] hover:text-[#D4A76A] transition-colors"
            >
              <i className="fas fa-shopping-cart text-xl"></i>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4A76A] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Hamburger */}
            <button
              className="md:hidden p-2 text-[#5A2B25]"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-[#D7CEC5] mt-2 pt-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#7D6E63] hover:text-[#5A2B25] font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            {!currentUser && (
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => { onLoginClick(); setMenuOpen(false); }}
                  className="flex-1 py-2 border-2 border-[#5A2B25] text-[#5A2B25] rounded-lg font-medium"
                >
                  Login
                </button>
                <button
                  onClick={() => { onLoginClick(); setMenuOpen(false); }}
                  className="flex-1 py-2 bg-[#5A2B25] text-white rounded-lg font-medium"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}