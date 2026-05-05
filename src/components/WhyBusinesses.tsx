"use client";

import Image from "next/image";

export default function WhyBusinesses() {
  return (
    <section id="businesses" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image - Left side */}
          <div className="relative">
            {/* <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <p className="text-gray-500 text-lg">Business Professional</p>
              </div>
            </div> */}
            <Image
              src="/images/why-business-trust-us.png"
              width={1000}
              height={1000}
              className="w-full rounded-lg"
              alt="Why Businesses Trust Us"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-primary mb-8">
              Why Businesses Trust Us
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Hiring the right people is critical for success. With our deep
              expertise and network, we help organizations connect with
              qualified CAs, finance specialists, and business advisors who
              bring knowledge, integrity, and impact.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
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
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    Expert Network
                  </h3>
                  <p className="text-gray-600">
                    Access to pre-vetted professionals with proven track records
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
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
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    Industry Expertise
                  </h3>
                  <p className="text-gray-600">
                    Deep understanding of accounting, tax, and finance
                    requirements
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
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
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    Quality Assurance
                  </h3>
                  <p className="text-gray-600">
                    Rigorous screening process ensures only top-tier candidates
                  </p>
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={() => (window.location.href = "/contact")}
                className="bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-colors duration-200"
              >
                Hire Top Talent
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
