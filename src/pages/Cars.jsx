import { useState, useMemo } from "react";
import CarCard from "../components/CarCard";
import SearchFilters from "../components/SearchFilters";
import { cars } from "../data/cars";

const Cars = () => {
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState("price");

  const filteredCars = useMemo(() => {
    let filtered = cars.filter((car) => {
      if (filters.make && car.make !== filters.make) return false;
      if (filters.minPrice && car.price < parseInt(filters.minPrice))
        return false;
      if (filters.maxPrice && car.price > parseInt(filters.maxPrice))
        return false;
      if (filters.minYear && car.year < parseInt(filters.minYear)) return false;
      if (filters.maxYear && car.year > parseInt(filters.maxYear)) return false;
      if (filters.transmission && car.transmission !== filters.transmission)
        return false;
      if (filters.fuelType && car.fuelType !== filters.fuelType) return false;
      return true;
    });

    // Sort cars
    switch (sortBy) {
      case "price":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "year":
        filtered.sort((a, b) => b.year - a.year);
        break;
      case "km":
        filtered.sort((a, b) => a.odometer - b.odometer);
        break;
      default:
        break;
    }

    return filtered;
  }, [filters, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="orange-metallic-bg text-white py-16 border-b border-orange-500">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Vehicle Inventory
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Browse our extensive collection of quality used cars in Brisbane
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <SearchFilters onFilterChange={setFilters} />
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          {/* Sort and Results Header */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 animate-fade-in">
            <div className="text-gray-600 mb-4 md:mb-0">
              Showing {filteredCars.length} of {cars.length} vehicles
            </div>
            <div className="flex items-center space-x-4">
              <label className="text-gray-700 font-medium">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="price">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="year">Year: Newest First</option>
                <option value="km">Kilometers: Low to High</option>
              </select>
            </div>
          </div>

          {/* Cars Grid */}
          {filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 animate-fade-in">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                No vehicles found
              </h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search filters to find more vehicles.
              </p>
              <button
                onClick={() => setFilters({})}
                className="orange-gradient text-white px-6 py-3 rounded-lg hover:orange-gradient-hover transition-colors duration-300 border border-orange-500"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 metallic-bg text-white border-t border-orange-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h2 className="text-3xl font-bold mb-6">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-xl mb-8 text-gray-300">
              Contact us with your requirements and we'll help you find your
              perfect vehicle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="orange-gradient text-white px-8 py-4 rounded-lg font-semibold hover:orange-gradient-hover transition-all duration-300 transform hover:scale-105 border border-orange-500">
                Contact Our Team
              </button>
              <button className="border-2 border-orange-400 text-orange-400 px-8 py-4 rounded-lg font-semibold hover:bg-orange-400 hover:text-white transition-all duration-300">
                Get Pre-Approved
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cars;
