const About = () => {
  const team = [
    {
      name: "John Smith",
      role: "Dealer Principal",
      experience: "25 years in automotive industry",
      description:
        "Passionate about helping customers find their perfect vehicle",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face"
    },
    {
      name: "Sarah Johnson",
      role: "Sales Manager",
      experience: "15 years experience",
      description: "Expert in vehicle finance and customer service",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"
    },
    {
      name: "Mike Brown",
      role: "Mechanical Inspector",
      experience: "20 years as qualified mechanic",
      description: "Ensures every vehicle meets our quality standards",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
    }
  ];

  const stats = [
    { number: "5000+", label: "Happy Customers", icon: "😊" },
    { number: "20+", label: "Years Experience", icon: "🏆" },
    { number: "100%", label: "Roadworthy", icon: "✅" },
    { number: "4.9★", label: "Customer Rating", icon: "⭐" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="orange-metallic-bg text-white py-20 border-b border-orange-500">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Brisbane Car Sheds
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Your trusted used car dealership in Brisbane for over 20 years
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Established in 2003, Brisbane Car Sheds has been serving the
                Brisbane community with quality used vehicles and exceptional
                customer service. What started as a small family business has
                grown into one of Brisbane's most trusted used car dealerships.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our commitment to transparency, fair pricing, and customer
                satisfaction has helped thousands of Brisbane residents find
                their perfect vehicle at the right price.
              </p>
              <div className="bg-orange-50 border-l-4 border-orange-600 p-4 rounded">
                <p className="text-orange-800 font-semibold">
                  "Our mission is simple: provide quality used cars with honest
                  service and the best value in Brisbane."
                </p>
              </div>
            </div>
            <div
              className="animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="metallic-gradient rounded-2xl p-1 shadow-2xl border border-orange-500">
                <div className="bg-white rounded-2xl p-8 h-80 flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1486496572940-2bb2341fdbdf?w=500&h=300&fit=crop"
                    alt="Brisbane Car Sheds Showroom"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in bg-gray-50 p-6 rounded-xl border border-gray-200"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 metallic-bg text-white border-t border-orange-500">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-300">
              Experienced professionals dedicated to your car buying experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-gray-800 p-8 rounded-xl shadow-lg text-center group animate-slide-up border border-orange-500/30"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="w-24 h-24 mx-auto metallic-gradient rounded-full p-1 mb-6 group-hover:scale-110 transition-transform duration-300 border border-orange-500">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-semibold mb-2">{member.name}</h3>
                <p className="text-orange-400 font-medium mb-2">
                  {member.role}
                </p>
                <p className="text-gray-400 text-sm mb-3">
                  {member.experience}
                </p>
                <p className="text-gray-300">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
