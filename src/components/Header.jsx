import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Browse Cars", path: "/cars" },
    { name: "About Us", path: "/about" },
    { name: "Finance", path: "/finance" },
    { name: "Get Pre-Approved", path: "/pre-approved" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Big Dynamic Logo */}
          <Link
            to="/"
            className="flex items-center space-x-4 animate-fade-in hover:scale-105 transition-transform duration-300"
          >
            <img
              src="/logo.svg"
              alt="Brisbane Car Sheds"
              className="h-24 w-auto"
            />
            <div className="flex flex-col">
              <div className="text-2xl font-bold text-gray-800">
                Brisbane Car Sheds
              </div>
              <div className="text-sm text-orange-600 font-semibold">
                Quality Used Cars
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-medium transition-all duration-300 hover:text-orange-600 ${
                  location.pathname === item.path
                    ? "text-orange-600 border-b-2 border-orange-600"
                    : "text-gray-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Contact Info */}
          <div className="hidden lg:block text-right">
            <div className="text-orange-600 font-bold text-lg">
              (07) 3216 4477
            </div>
            <div className="text-sm text-gray-600">
              Open Today: 8:00am - 5:30pm
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div
              className={`w-6 h-0.5 bg-gray-600 mb-1.5 transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-gray-600 mb-1.5 transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 animate-slide-up">
            <div className="flex flex-col space-y-4 bg-gray-50 rounded-lg p-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`font-medium py-2 px-4 rounded-lg transition-all duration-300 ${
                    location.pathname === item.path
                      ? "bg-orange-600 text-white"
                      : "text-gray-600 hover:bg-gray-200"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-300">
                <div className="text-orange-600 font-bold">(07) 3216 4477</div>
                <div className="text-sm text-gray-600">
                  Open Today: 8:00am - 5:30pm
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
