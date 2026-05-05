import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image - Left side */}
          <div className="relative">
            {/* <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <p className="text-gray-500 text-lg">Our Team & Legacy</p>
              </div>
            </div> */}
            <Image
              src="/images/think-about-forward.jpeg"
              width={1000}
              height={1000}
              className="w-full rounded-lg"
              alt="About Think forward"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-primary mb-8">
              About Think FWD Consulting Services
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              At Think FWD Consulting Services, we believe great careers are
              built when the right people meet the right opportunities. Whether
              you are a Chartered Accountant (CA), CPA, Tax Consultant, Business
              Strategist, or Finance Professional, we help you step forward into
              roles where your expertise is valued, your growth is supported,
              and your future is secured.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Backed by the trusted legacy of{" "}
              <span className="font-bold text-accent">SanjayTaxPro</span> and
              decades of proven excellence in tax, accounting, and business
              advisory, we understand both sides of the hiring equation—what
              professionals aspire for and what businesses need.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
