const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info with Dynamic Logo */}
          <div className="animate-fade-in">
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/logo-sm.svg"
                alt="Brisbane Car Sheds"
                className="h-16 w-auto"
              />
              <div>
                <h3 className="text-xl font-bold">Brisbane Car Sheds</h3>
                <p className="text-orange-400 text-sm">Quality Used Cars</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted used car dealership in Brisbane with over 20 years of
              experience.
            </p>
            <div className="text-gray-300 space-y-1">
              <p className="flex items-center">
                <span className="mr-2">🏢</span>
                123 Smith Street, Brisbane QLD 4000
              </p>
              <p className="flex items-center">
                <span className="mr-2">📞</span>
                (07) 3216 4477
              </p>
              <p className="flex items-center">
                <span className="mr-2">📧</span>
                info@brisbanecarshed.com.au
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/cars"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Browse Cars
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/finance"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Finance
                </a>
              </li>
              <li>
                <a
                  href="/pre-approved"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Get Pre-Approved
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">
              Business Hours
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li>Monday - Friday: 8:00 AM - 5:30 PM</li>
              <li>Saturday: 8:00 AM - 4:00 PM</li>
              <li>Sunday: 10:00 AM - 3:00 PM</li>
              <li>Public Holidays: Closed</li>
            </ul>
          </div>

          {/* Services */}
          <div className="animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <h4 className="text-lg font-semibold mb-4 text-orange-400">
              Our Services
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center">
                <span className="text-orange-400 mr-2">✅</span>
                Quality Used Cars
              </li>
              <li className="flex items-center">
                <span className="text-orange-400 mr-2">✅</span>
                Car Finance
              </li>
              <li className="flex items-center">
                <span className="text-orange-400 mr-2">✅</span>
                Trade-ins Welcome
              </li>
              <li className="flex items-center">
                <span className="text-orange-400 mr-2">✅</span>
                Warranty Available
              </li>
              <li className="flex items-center">
                <span className="text-orange-400 mr-2">✅</span>
                Roadworthy Certificates
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Brisbane Car Sheds. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
