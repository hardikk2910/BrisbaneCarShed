const Hero = () => {
  return (
    <section className="orange-metallic-bg min-h-96 flex items-center justify-center text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-orange-400 rounded-full"></div>
        <div className="absolute top-32 right-20 w-12 h-12 border-2 border-orange-400 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border-2 border-orange-400 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="animate-slide-up">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Quality Used Cars in{" "}
            <span className="text-orange-400">Brisbane</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Trusted used car dealership with over 20 years of experience. Best
            prices guaranteed!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="orange-gradient text-white px-8 py-4 rounded-lg font-semibold hover:orange-gradient-hover transition-all duration-300 transform hover:scale-105 shadow-lg border border-orange-500">
              Browse Our Cars
            </button>
            <button className="border-2 border-orange-400 text-orange-400 px-8 py-4 rounded-lg font-semibold hover:bg-orange-400 hover:text-white transition-all duration-300 transform hover:scale-105">
              Get Pre-Approved
            </button>
          </div>
        </div>
      </div>

      {/* Animated floating car icon */}
      <div className="absolute bottom-10 right-10 text-6xl animate-bounce-slow opacity-30">
        🚗
      </div>
    </section>
  );
};

export default Hero;
