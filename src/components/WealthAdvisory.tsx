export default function WealthAdvisory() {
  const wealthServices = [
    { name: "Financial Goal Development", icon: "🎯" },
    { name: "Investment Real Estate Portfolio Recommendations", icon: "🏘️" },
    { name: "Cash Flow Planning & Budgeting", icon: "💰" },
    { name: "Stock Option & Equity Compensation Planning", icon: "📊" },
    { name: "Small Business Retirement Planning", icon: "🏖️" },
    { name: "Financial Organization / Balance Sheet Preparation", icon: "📋" }
  ]

  return (
    <section className="py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-8">
            A Better Way To Build Wealth
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Your After-Tax Return Matters Most
          </p>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-12">
            Tax saving strategies only work when clients, CPAs and CFPs can collaborate seamlessly. This rarely happens without the right structure or alignment. Think FWD has created an integrated offering that provides its clients with advisory services that strike the right balance between tax efficiency and prudent investing.
          </p>
        </div>

        {/* Wealth Image Placeholder */}
        <div className="flex justify-center mb-16">
          <div className="w-64 h-64 bg-gray-600 rounded-lg flex items-center justify-center">
            <span className="text-gray-300 text-lg">Think FWD Private Wealth</span>
          </div>
        </div>

        <div className="text-center mb-16">
          <h3 className="text-2xl font-bold mb-8">
            Think FWD Private Wealth Services
          </h3>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto mb-12">
            We build financial plans and investment strategies for our clients that equally weigh tax efficiency and overall investment performance.
          </p>
        </div>

        {/* Wealth Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wealthServices.map((service, index) => (
            <div
              key={index}
              className="bg-gray-800 border border-gray-700 rounded-lg p-6 text-center hover:border-accent hover:shadow-lg transition-all duration-300"
            >
              <div className="text-3xl mb-3">{service.icon}</div>
              <h4 className="font-semibold text-white">{service.name}</h4>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-all duration-200">
            Wealth Solutions
          </button>
        </div>
      </div>
    </section>
  )
}
