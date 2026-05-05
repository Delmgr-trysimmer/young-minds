export default function CPAFinder() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-8">
            Find Your Think FWD CPA
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-12">
            When you work with Think FWD, you're actually working with your very own Think FWD CPA, instead of a rotating roster of staff like you get with the traditional CPA firm. Select a specialty below to get matched with the right CPA.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for a CPA by specialty or location..."
              className="w-full px-6 py-4 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-accent text-white px-6 py-2 rounded-lg hover:bg-cyan-600 transition-colors duration-200">
              Search
            </button>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center mb-16">
          <div className="text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-gray-500 text-lg">Remote CPA Map</p>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary mb-8">
            Nationwide Reach with your Think FWD CPA
          </h3>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-8">
            Because we're entirely cloud-based, we can work with you from anywhere. If you prefer to work with a local CPA, check out our quickly growing list of locations.
          </p>
          <button className="bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-all duration-200">
            Choose a Location
          </button>
        </div>
      </div>
    </section>
  )
}
