import Hero from "../components/Hero";
import CarCard from "../components/CarCard";
import { cars } from "../data/cars";

const Home = () => {
  const featuredCars = cars.slice(0, 6);

  const features = [
    {
      title: "20+ Years Experience",
      description:
        "Trusted used car dealership serving Brisbane for over two decades.",
      icon: "🏆",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&h=200&fit=crop"
    },
    {
      title: "Quality Checked",
      description:
        "Every vehicle undergoes thorough inspection and comes with roadworthy certificate.",
      icon: "✅",
      image:
        "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=300&h=200&fit=crop"
    },
    {
      title: "Best Prices",
      description:
        "Competitive pricing with guaranteed best deals in Brisbane.",
      icon: "💰",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=200&fit=crop"
    },
    {
      title: "Finance Options",
      description: "Flexible finance solutions to help you drive away today.",
      icon: "📄",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop"
    }
  ];

  return (
    <div>
      <Hero />

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Why Choose Brisbane Car Sheds?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We make buying used cars simple, transparent, and affordable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-slide-up border border-gray-200"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="h-32 overflow-hidden rounded-t-xl">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Featured Vehicles
            </h2>
            <p className="text-xl text-gray-600">
              Check out our latest quality used cars
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="text-center mt-12 animate-fade-in">
            <button className="orange-gradient text-white px-8 py-4 rounded-lg font-semibold hover:orange-gradient-hover transition-all duration-300 transform hover:scale-105 border border-orange-500">
              View All Vehicles
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 metallic-bg text-white border-t border-orange-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Find Your Next Car?
            </h2>
            <p className="text-xl mb-8 text-gray-300">
              Visit our showroom today or browse our extensive inventory online.
              Our friendly team is here to help you find the perfect vehicle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="orange-gradient text-white px-8 py-4 rounded-lg font-semibold hover:orange-gradient-hover transition-all duration-300 transform hover:scale-105 border border-orange-500">
                Browse All Cars
              </button>
              <button className="border-2 border-orange-400 text-orange-400 px-8 py-4 rounded-lg font-semibold hover:bg-orange-400 hover:text-white transition-all duration-300">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
