import { useState } from "react";

const PreApproved = () => {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",

    // Employment Information
    employmentStatus: "",
    employerName: "",
    jobTitle: "",
    income: "",

    // Loan Requirements
    desiredLoanAmount: "",
    loanTerm: "60",

    // Vehicle Preferences
    vehicleType: "",
    maxPrice: "",
    preferredMakes: "",

    // Consent
    privacyConsent: false,
    creditCheckConsent: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Pre-approval form submitted:", formData);
    alert(
      "Thank you for your pre-approval application! We will contact you within 24 hours."
    );
    // Reset form or redirect
  };

  const employmentOptions = [
    "Full-Time Employed",
    "Part-Time Employed",
    "Self-Employed",
    "Casual Employed",
    "Pensioner",
    "Student",
    "Unemployed"
  ];

  const vehicleTypes = [
    "Sedan",
    "Hatchback",
    "SUV",
    "Ute",
    "Van",
    "Wagon",
    "Sports Car",
    "Family Car"
  ];

  const benefits = [
    {
      icon: "⚡",
      title: "Fast Approval",
      description:
        "Get pre-approved in as little as 30 minutes during business hours"
    },
    {
      icon: "💰",
      title: "Know Your Budget",
      description: "Shop with confidence knowing exactly what you can afford"
    },
    {
      icon: "🤝",
      title: "Better Negotiating",
      description:
        "Stronger negotiating position when you're a pre-approved buyer"
    },
    {
      icon: "📊",
      title: "No Credit Impact",
      description: "Soft credit check that doesn't affect your credit score"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="orange-metallic-bg text-white py-20 border-b border-orange-500">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Get Pre-Approved
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Know your budget before you shop. Fast, easy, and no impact on your
            credit score.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Benefits Sidebar */}
            <div className="lg:col-span-1 animate-slide-up">
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 sticky top-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Why Get Pre-Approved?
                </h2>

                <div className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 metallic-gradient rounded-full flex items-center justify-center border border-orange-500">
                        <span className="text-orange-400 text-xl">
                          {benefit.icon}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <h3 className="font-semibold text-orange-800 mb-2">
                    What You'll Need
                  </h3>
                  <ul className="text-orange-700 text-sm space-y-1">
                    <li>• Driver's License</li>
                    <li>• Proof of Income</li>
                    <li>• Residential History</li>
                    <li>• Basic Personal Details</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Main Form */}
            <div
              className="lg:col-span-2 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          Date of Birth *
                        </label>
                        <input
                          type="date"
                          name="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Employment Information */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">
                      Employment Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-gray-700 font-semibold mb-2">
                          Employment Status *
                        </label>
                        <select
                          name="employmentStatus"
                          value={formData.employmentStatus}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        >
                          <option value="">Select Employment Status</option>
                          {employmentOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          Employer Name
                        </label>
                        <input
                          type="text"
                          name="employerName"
                          value={formData.employerName}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          Job Title
                        </label>
                        <input
                          type="text"
                          name="jobTitle"
                          value={formData.jobTitle}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-gray-700 font-semibold mb-2">
                          Annual Income (AUD) *
                        </label>
                        <input
                          type="number"
                          name="income"
                          value={formData.income}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="75000"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Loan Requirements */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">
                      Loan Requirements
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          Desired Loan Amount *
                        </label>
                        <input
                          type="number"
                          name="desiredLoanAmount"
                          value={formData.desiredLoanAmount}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="25000"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          Preferred Loan Term *
                        </label>
                        <select
                          name="loanTerm"
                          value={formData.loanTerm}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        >
                          <option value="36">36 months (3 years)</option>
                          <option value="48">48 months (4 years)</option>
                          <option value="60">60 months (5 years)</option>
                          <option value="72">72 months (6 years)</option>
                          <option value="84">84 months (7 years)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Vehicle Preferences */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">
                      Vehicle Preferences
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          Vehicle Type
                        </label>
                        <select
                          name="vehicleType"
                          value={formData.vehicleType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        >
                          <option value="">Any Type</option>
                          {vehicleTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                          Maximum Vehicle Price
                        </label>
                        <input
                          type="number"
                          name="maxPrice"
                          value={formData.maxPrice}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="35000"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-gray-700 font-semibold mb-2">
                          Preferred Makes/Models
                        </label>
                        <input
                          type="text"
                          name="preferredMakes"
                          value={formData.preferredMakes}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          placeholder="e.g., Toyota, Mazda, Hyundai"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Consent */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">
                      Consent & Authorization
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          name="privacyConsent"
                          checked={formData.privacyConsent}
                          onChange={handleChange}
                          required
                          className="mt-1 w-4 h-4 text-orange-600 focus:ring-orange-500 rounded"
                        />
                        <label className="text-gray-700 text-sm">
                          I consent to Brisbane Car Sheds collecting and using
                          my personal information in accordance with the Privacy
                          Policy for the purpose of processing my pre-approval
                          application.
                        </label>
                      </div>
                      <div className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          name="creditCheckConsent"
                          checked={formData.creditCheckConsent}
                          onChange={handleChange}
                          required
                          className="mt-1 w-4 h-4 text-orange-600 focus:ring-orange-500 rounded"
                        />
                        <label className="text-gray-700 text-sm">
                          I authorize Brisbane Car Sheds to perform a credit
                          check for the purpose of assessing my pre-approval
                          application. I understand this is a soft check that
                          will not affect my credit score.
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-6 border-t border-gray-200">
                    <button
                      type="submit"
                      className="w-full orange-gradient text-white py-4 rounded-lg font-semibold hover:orange-gradient-hover transition-all duration-300 transform hover:scale-105 text-lg border border-orange-500"
                    >
                      Submit Pre-Approval Application
                    </button>
                    <p className="text-center text-gray-600 text-sm mt-4">
                      One of our finance specialists will contact you within 24
                      hours
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PreApproved;
