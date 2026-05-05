export default function FocusAreas() {
  const focusAreas = [
    {
      title: "Chartered Accountants (CA) & CPAs",
      icon: (
        <svg className="h-12 w-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Business Consulting & Corporate Finance",
      icon: (
        <svg className="h-12 w-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      title: "Tax Preparation & Advisory Experts",
      icon: (
        <svg className="h-12 w-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: "Compliance, Risk & Strategy Professionals",
      icon: (
        <svg className="h-12 w-12 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    }
  ]

  return (
    <section id="focus" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-8">
            Our Focus Areas
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We specialize in connecting top talent with leading organizations across these key professional areas.
          </p>
        </div>
        
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {focusAreas.map((area, index) => (
                    <div
                      key={index}
                      className="group p-8 bg-white border border-gray-200 rounded-lg hover:border-accent hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center"
                    >
                      <div className="flex justify-center mb-6">
                        {area.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-primary group-hover:text-accent transition-colors duration-200 leading-tight">
                        {area.title}
                      </h3>
                    </div>
                  ))}
                </div>
      </div>
    </section>
  )
}
