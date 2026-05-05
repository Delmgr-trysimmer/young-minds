export default function BusinessSolutions() {
  const industries = [
    { name: "Agriculture", icon: "🌾" },
    { name: "Manufacturing & Distribution", icon: "🏭" },
    { name: "Bio-Tech", icon: "🧬" },
    { name: "Medical & Dental", icon: "🏥" },
    { name: "Cannabis", icon: "🌿" },
    { name: "Non-Profits", icon: "🤝" },
    { name: "Construction", icon: "🏗️" },
    { name: "Professional Services", icon: "💼" },
    { name: "Esports & Content Creators", icon: "🎮" },
    { name: "Real Estate", icon: "🏠" },
    { name: "eCommerce", icon: "🛒" },
    { name: "Retail", icon: "🛍️" },
    { name: "Governmental", icon: "🏛️" },
    { name: "Technology", icon: "💻" }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-8">
            Tax & Accounting Solutions for <em className="text-accent">Businesses.</em>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 mb-6">
              <strong>The Problem:</strong> Small businesses are making uninformed decisions because they aren't receiving timely, accurate and actionable financial data from their accountant. They're also not receiving the strategic guidance they need in order to plan for and reduce their taxes.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              We hate this. This is why we combine bookkeeping and tax services for our business clients to ensure they're making informed, tax-savvy decisions to move their business forward. We take an Advisory-First approach and need good data to bring the most value to every engagement.
            </p>
          </div>
        </div>

        {/* CPA Image Placeholder */}
        <div className="flex justify-center mb-16">
          <div className="w-64 h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 text-lg">CPA at Work</span>
          </div>
        </div>

        <div className="text-center mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8">
            Tax & Accounting Expertise for a Variety of Industries
          </h3>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-12">
            Every business is unique. When it comes to tax laws and creating insightful accounting, this couldn't be more true. We serve a wide array of industries and have deep specialization in various industry verticals including but not limited to the following:
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-accent hover:shadow-lg transition-all duration-300"
            >
              <div className="text-3xl mb-3">{industry.icon}</div>
              <h4 className="font-semibold text-primary">{industry.name}</h4>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-all duration-200">
            Business Solutions
          </button>
        </div>
      </div>
    </section>
  )
}
