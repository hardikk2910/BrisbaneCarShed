import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry! We will contact you shortly.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: "📞",
      title: "Phone",
      details: "(07) 3216 4477",
      description: "Call us to discuss your needs"
    },
    {
      icon: "📧",
      title: "Email",
      details: "info@brisbanecarshed.com.au",
      description: "Send us an email anytime"
    },
    {
      icon: "🏢",
      title: "Showroom",
      details: "2B Secam St Mansfield QLD 4122",
      description: "Visit our Brisbane showroom"
    },
    {
      icon: "🕒",
      title: "Business Hours",
      details: "Mon-Fri: 8:00 AM - 5:30 PM",
      description: "Sat: 8:00 AM - 4:00 PM, Sun: 10:00 AM - 3:00 PM"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="orange-metallic-bg text-white py-20 border-b border-orange-500">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Get in touch with our friendly team at Brisbane Car Sheds
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 animate-slide-up">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">
                Get In Touch
              </h2>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 rounded-lg hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-200"
                  >
                    <div className="text-2xl">{info.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">
                        {info.title}
                      </h3>
                      <p className="text-orange-600 font-medium">
                        {info.details}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {info.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-8 p-6 bg-white rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {["Facebook", "Instagram", "Google"].map((social) => (
                    <button
                      key={social}
                      className="w-12 h-12 metallic-gradient rounded-full flex items-center justify-center hover:orange-gradient transition-all duration-300 transform hover:scale-110 border border-orange-500"
                    >
                      <span className="text-orange-400 hover:text-white transition-colors">
                        {social[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className="lg:col-span-2 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                        placeholder="04XX XXX XXX"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                      >
                        <option value="">Select a subject</option>
                        <option value="car-inquiry">Car Inquiry</option>
                        <option value="test-drive">Book Test Drive</option>
                        <option value="finance">Finance Inquiry</option>
                        <option value="service">Service & Maintenance</option>
                        <option value="general">General Question</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Tell us about the vehicle you're interested in or how we can help you..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full orange-gradient text-white py-4 rounded-lg font-semibold hover:orange-gradient-hover transition-all duration-300 transform hover:scale-105 shadow-lg border border-orange-500"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 metallic-bg text-white border-t border-orange-500">
        <div className="container mx-auto px-4 animate-fade-in">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Visit Our Showroom</h2>
            <p className="text-xl text-gray-300">
              Come see our vehicles in person
            </p>
          </div>

          <div className="metallic-gradient rounded-2xl p-1 shadow-2xl border border-orange-500">
            <div className="bg-gray-800 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <p className="text-xl font-semibold mb-2">
                  Interactive Map Here
                </p>
                <p className="text-gray-400">2B Secam St Mansfield QLD 4122</p>
                <p className="text-gray-400 mt-2">
                  Free parking available on site
                </p>
                <div className="mt-4">
                  <button className="orange-gradient text-white px-6 py-3 rounded-lg hover:orange-gradient-hover transition-colors duration-300 border border-orange-500">
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
