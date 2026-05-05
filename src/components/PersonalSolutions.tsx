export default function PersonalSolutions() {
  const specialties = [
    { name: "1031 Exchange", icon: "🔄" },
    { name: "Rental Properties", icon: "🏘️" },
    { name: "Stock Compensation", icon: "📈" },
    { name: "Foreign Tax", icon: "🌍" },
    { name: "Estate & Trust Planning", icon: "📜" },
    { name: "Military", icon: "🎖️" },
    { name: "Cryptocurrency & NFTs", icon: "₿" },
    { name: "Multi-State Filings", icon: "🗺️" }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-8">
            Tax Advisory & Compliance Services for <em className="text-accent">People.</em>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 mb-6">
              <strong>The Problem:</strong> It's not until you file your personal tax return that you feel the sting of your tax situation. Whether it's an unwanted surprise in the amount owed or refunded, or the realization that you left significant tax savings on the table, the sting hurts.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              We believe in <strong>No Surprises</strong>, especially the bad kind. This is why we work collaboratively with our clients to ensure they plan for and reduce taxes wherever possible. We make sure every engagement requires a level of Tax Planning with your CPA, period.
            </p>
          </div>
        </div>

        {/* Advisors Image Placeholder */}
        <div className="flex justify-center mb-16">
          <div className="w-64 h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 text-lg">Think FWD Advisors</span>
          </div>
        </div>

        <div className="text-center mb-16">
          <h3 className="text-2xl font-bold text-primary mb-8">
            Expert Tax CPAs for Any Situation
          </h3>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-12">
            The do-it-all tax pros out there often don't understand the nuances of specific types of taxpayers and the specific strategies available to them, nor their unique compliance requirements. So that you're not stuck with 'one-size-fits-all' services, the Think FWD stable is stacked with experts in these nuanced areas, including but not limited to the following:
          </p>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {specialties.map((specialty, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center hover:border-accent hover:shadow-lg transition-all duration-300"
            >
              <div className="text-3xl mb-3">{specialty.icon}</div>
              <h4 className="font-semibold text-primary">{specialty.name}</h4>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-all duration-200">
            Personal Solutions
          </button>
        </div>
      </div>
    </section>
  )
}
