"use client";

import Image from "next/image";

export default function WhyProfessionals() {
  const professionalBenefits = [
    "Access to exclusive opportunities in Accounting, Taxation, Business Consulting, and Finance",
    "Transparent and supportive hiring process tailored to your skills",
    "Career guidance from industry leaders who have walked the same path",
    "Strong connections with leading organizations across California & beyond",
  ];

  return (
    <section id="professionals" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-primary mb-8">
              Why Professionals Choose Us
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We understand what professionals need to advance their careers.
              Our comprehensive approach ensures you get the opportunities and
              support you deserve.
            </p>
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
                  <span className="text-gray-700 text-lg leading-relaxed">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <button
                onClick={() => (window.location.href = "/contact")}
                className="bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-colors duration-200"
              >
                Submit Your Resume
              </button>
            </div>
          </div>

          {/* Image - Right side */}
          <div className="relative">
            {/* <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-gray-500 text-lg">Professional Portrait</p>
              </div>
            </div> */}
            <Image
              src="/images/why-choose-us.png"
              width={1000}
              height={1000}
              className="w-full rounded-lg"
              alt="  Why Professionals Choose Us"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
