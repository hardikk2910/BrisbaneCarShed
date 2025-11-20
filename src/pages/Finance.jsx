import { useState } from "react";

const Finance = () => {
  const [formData, setFormData] = useState({
    loanAmount: "",
    term: "60",
    income: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculatePayment = () => {
    const amount = parseFloat(formData.loanAmount);
    const term = parseFloat(formData.term);
    const rate = 0.079; // 7.9% APR

    if (amount && term) {
      const monthlyRate = rate / 12;
      const payment =
        (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -term));
      return payment.toFixed(2);
    }
    return "0";
  };

  const financeOptions = [
    {
      title: "Pre-Approval",
      description:
        "Get pre-approved before you shop and know exactly what you can afford.",
      benefits: [
        "Quick approval",
        "Know your budget",
        "Better negotiating power"
      ],
      icon: "🚀",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop"
    },
    {
      title: "Flexible Terms",
      description:
        "Choose from 12 to 84 month terms with competitive interest rates.",
      benefits: ["12-84 month terms", "Fixed rates", "No early payment fees"],
      icon: "📅",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=200&fit=crop"
    },
    {
      title: "Bad Credit OK",
      description:
        "We work with all credit types and situations to get you approved.",
      benefits: [
        "All credit types",
        "Specialized lenders",
        "Credit rebuilding"
      ],
      icon: "💳",
      image:
        "https://images.unsplash.com/photo-1563017940-49f29d8aafc1?w=300&h=200&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="orange-metallic-bg text-white py-20 border-b border-orange-500">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Car Finance Solutions
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Affordable financing options to get you behind the wheel today
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Calculator */}
            <div className="animate-slide-up">
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  Payment Calculator
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Loan Amount ($)
                    </label>
                    <input
                      type="number"
                      name="loanAmount"
                      value={formData.loanAmount}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                      placeholder="25000"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Loan Term (Months)
                    </label>
                    <select
                      name="term"
                      value={formData.term}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="36">36 months</option>
                      <option value="48">48 months</option>
                      <option value="60">60 months</option>
                      <option value="72">72 months</option>
                      <option value="84">84 months</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Annual Income ($)
                    </label>
                    <input
                      type="number"
                      name="income"
                      value={formData.income}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                      placeholder="75000"
                    />
                  </div>

                  {/* Results */}
                  <div className="bg-orange-50 border border-orange-200 p-6 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-4">
                      Estimated Payment
                    </h3>
                    <div className="text-3xl font-bold text-orange-600 mb-2">
                      ${calculatePayment()}/month
                    </div>
                    <p className="text-sm text-gray-600">
                      *Estimated payment based on 7.9% APR. Actual rates may
                      vary.
                    </p>
                  </div>

                  <button className="w-full orange-gradient text-white py-4 rounded-lg font-semibold hover:orange-gradient-hover transition-all duration-300 transform hover:scale-105 border border-orange-500">
                    Apply for Finance
                  </button>
                </div>
              </div>
            </div>

            {/* Finance Options */}
            <div
              className="animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-8">
                Why Finance With Us?
              </h2>

              <div className="space-y-6">
                {financeOptions.map((option, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-orange-600 hover:shadow-xl transition-all duration-300 border border-gray-200"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 metallic-gradient rounded-full flex items-center justify-center border border-orange-500">
                          <span className="text-orange-400 text-xl">
                            {option.icon}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">
                          {option.title}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {option.description}
                        </p>
                        <ul className="space-y-2">
                          {option.benefits.map((benefit, benefitIndex) => (
                            <li
                              key={benefitIndex}
                              className="flex items-center text-gray-700"
                            >
                              <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="mt-8 bg-orange-50 border border-orange-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-orange-800 mb-3">
                  What You'll Need
                </h3>
                <ul className="text-orange-700 space-y-2">
                  <li className="flex items-center">
                    <span className="mr-2">📄</span>
                    Driver's license
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2">💰</span>
                    Proof of income (last 2 payslips)
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2">🏠</span>
                    Proof of residence
                  </li>
                  <li className="flex items-center">
                    <span className="mr-2">🏦</span>
                    Bank account details
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 metallic-bg text-white border-t border-orange-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Get Pre-Approved?
            </h2>
            <p className="text-xl mb-8 text-gray-300">
              Start your finance application today and get pre-approved in as
              little as 30 minutes. No impact on your credit score.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="orange-gradient text-white px-8 py-4 rounded-lg font-semibold hover:orange-gradient-hover transition-all duration-300 transform hover:scale-105 border border-orange-500">
                Apply Now
              </button>
              <button className="border-2 border-orange-400 text-orange-400 px-8 py-4 rounded-lg font-semibold hover:bg-orange-400 hover:text-white transition-all duration-300">
                Call (07) 3216 4477
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Finance;
