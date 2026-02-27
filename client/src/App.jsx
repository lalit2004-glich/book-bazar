import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedBooks from "./components/FeaturedBooks";
import SellSection from "./components/SellSection";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";
import SellBookModal from "./components/modals/SellBookModal";
import AuthModal from "./components/modals/AuthModal";
import CartModal from "./components/modals/CartModal";
import BookDetailsModal from "./components/modals/BookDetailsModal";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "./components/ui/Toaster";

export default function App() {
  const [activeModal, setActiveModal] = useState(null); // 'auth' | 'cart' | 'sell' | 'bookDetails'
  const [selectedBook, setSelectedBook] = useState(null);
  const [activeSection, setActiveSection] = useState("home");

  const openModal = (modal, data = null) => {
    setActiveModal(modal);
    if (data) setSelectedBook(data);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedBook(null);
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-[#F8F3ED] font-poppins text-[#2C1810]">
          <Navbar
            onLoginClick={() => openModal("auth")}
            onCartClick={() => openModal("cart")}
            activeSection={activeSection}
          />
          <main>
            <Hero onSectionChange={setActiveSection} />
            <Categories />
            <FeaturedBooks onBookClick={(book) => openModal("bookDetails", book)} />
            <SellSection onSellClick={() => openModal("sell")} />
            <HowItWorks />
          </main>
          <Footer />

          {/* Modals */}
          {activeModal === "auth" && <AuthModal onClose={closeModal} />}
          {activeModal === "cart" && <CartModal onClose={closeModal} />}
          {activeModal === "sell" && <SellBookModal onClose={closeModal} />}
          {activeModal === "bookDetails" && selectedBook && (
            <BookDetailsModal book={selectedBook} onClose={closeModal} />
          )}

          <Toaster />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}