const CarCard = ({ car }) => {
  // Sample car images based on make and model
  const carImages = {
    "Toyota Corolla":
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=400&h=250&fit=crop",
    "Mazda CX-5":
      "https://images.unsplash.com/photo-1563720223480-8bfe38a7c7fa?w=400&h=250&fit=crop",
    "Hyundai i30":
      "https://images.unsplash.com/photo-1551524164-6ca64fb0e863?w=400&h=250&fit=crop",
    "Kia Sportage":
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=250&fit=crop",
    "Ford Ranger":
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=250&fit=crop",
    "Toyota Camry":
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=250&fit=crop",
    "Holden Colorado":
      "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=250&fit=crop",
    "Mazda BT-50":
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=250&fit=crop"
  };

  const imageUrl =
    carImages[`${car.make} ${car.model}`] ||
    "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=250&fit=crop";

  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in border border-gray-200">
      {/* Car Image */}
      <div className="relative h-48 bg-gray-200 rounded-t-lg overflow-hidden">
        <img
          src={imageUrl}
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-3 left-3 metallic-gradient text-orange-400 px-3 py-1 rounded text-sm font-semibold border border-orange-500">
          {car.year}
        </div>
        <div className="absolute top-3 right-3 orange-gradient text-white px-3 py-1 rounded text-sm font-semibold">
          ${car.price.toLocaleString()}
        </div>
      </div>

      {/* Car Details */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          {car.make} {car.model}
        </h3>

        <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-gray-600">
          <div className="flex items-center">
            <span className="mr-2">📏</span>
            {car.odometer.toLocaleString()} km
          </div>
          <div className="flex items-center">
            <span className="mr-2">⚙️</span>
            {car.transmission}
          </div>
          <div className="flex items-center">
            <span className="mr-2">⛽</span>
            {car.fuelType}
          </div>
          <div className="flex items-center">
            <span className="mr-2">🎨</span>
            {car.color}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-orange-600">
            ${car.price.toLocaleString()}
          </span>
          <button className="orange-gradient text-white px-4 py-2 rounded hover:orange-gradient-hover transition-colors duration-300 border border-orange-500">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
