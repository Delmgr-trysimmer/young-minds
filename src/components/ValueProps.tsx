export default function ValueProps() {
  const professionalBenefits = [
    "Access to exclusive opportunities in Accounting, Taxation, Business Consulting, and Finance",
    "Transparent and supportive hiring process tailored to your skills",
    "Career guidance from industry leaders who have walked the same path",
    "Strong connections with leading organizations across California & beyond"
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* For Professionals */}
          <div id="professionals">
            <h2 className="text-3xl font-bold text-primary mb-8">
              Why Professionals Choose Us
            </h2>
            <ul className="space-y-6">
              {professionalBenefits.map((benefit, index) => (
                <li key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                      <svg
                        className="h-4 w-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <span className="text-gray-700 text-lg leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* For Businesses */}
          <div id="businesses">
            <h2 className="text-3xl font-bold text-primary mb-8">
              Why Businesses Trust Us
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Hiring the right people is critical for success. With our deep expertise and network, we help organizations connect with qualified CAs, finance specialists, and business advisors who bring knowledge, integrity, and impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
