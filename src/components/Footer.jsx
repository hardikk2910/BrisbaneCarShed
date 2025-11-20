const Footer = () => {
  return (
    <footer className="metallic-bg text-white py-12 border-t border-orange-500">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="animate-fade-in">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 metallic-gradient rounded-full flex items-center justify-center border border-orange-500">
                <span className="text-orange-400 font-bold text-sm">BCS</span>
              </div>
              <h3 className="text-2xl font-bold">Brisbane Car Sheds</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted used car dealership in Brisbane with over 20 years of
              experience.
            </p>
            <div className="text-gray-300 space-y-1">
              <p>🏢 2B Secam St Mansfield QLD 4122</p>
              <p>📞 (07) 3216 4477</p>
              <p>📧 info@brisbanecarshed.com.au</p>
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
                  Used Cars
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
