import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function AuthModal({ onClose }) {
  const [activeTab, setActiveTab] = useState("login");
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({ name: "", email: "", password: "", userType: "buyer" });
  const { login, signup } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    login(loginData.email, loginData.password);
    onClose();
  };

  const handleSignup = (e) => {
    e.preventDefault();
    signup(signupData.name, signupData.email, signupData.password, signupData.userType);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-[#D7CEC5]">
          <h3 className="text-xl font-bold text-[#2C1810]">Welcome to BookBazar</h3>
          <button onClick={onClose} className="text-[#7D6E63] hover:text-[#5A2B25] text-xl">
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#D7CEC5]">
          {["login", "signup"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 font-medium capitalize transition-colors ${activeTab === tab
                  ? "text-[#5A2B25] border-b-2 border-[#5A2B25]"
                  : "text-[#7D6E63] hover:text-[#5A2B25]"
                }`}
            >
              {tab === "login" ? "Login" : "Sign Up"}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === "login" ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-1">Email</label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="student@college.edu"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-1">Password</label>
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white rounded-lg font-medium hover:from-[#4A1F1B] hover:to-[#5A2B25] transition-all"
              >
                Login
              </button>
              <p className="text-xs text-center text-[#7D6E63]">Demo: Any credentials will work.</p>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-1">Full Name</label>
                <input
                  id="signup-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={signupData.name}
                  onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-1">Email</label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="student@college.edu"
                  value={signupData.email}
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-1">Password</label>
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  required
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={signupData.password}
                  onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                  className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#2C1810] mb-1">I want to</label>
                <select
                  id="signup-userType"
                  name="userType"
                  value={signupData.userType}
                  onChange={(e) => setSignupData({ ...signupData, userType: e.target.value })}
                  className="w-full px-4 py-3 border border-[#D7CEC5] rounded-lg outline-none focus:border-[#5A2B25]"
                >
                  <option value="buyer">Buy Books</option>
                  <option value="seller">Sell Books</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-br from-[#5A2B25] to-[#6B3A33] text-white rounded-lg font-medium hover:from-[#4A1F1B] hover:to-[#5A2B25] transition-all"
              >
                Create Account
              </button>
              <p className="text-xs text-center text-[#7D6E63]">Demo: No real account will be created.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}