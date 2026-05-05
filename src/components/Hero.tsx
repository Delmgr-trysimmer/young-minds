'use client'

export default function Hero() {
  return (
    <section id="home" className="pt-16 relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/hero-background.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Fallback gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent"></div>
        </div>
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

              {/* Main Hero Content */}
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
                <div className="text-center mb-16">
                  <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-8">
                    Think Forward. <span className="text-accent">Build Your Future Today.</span>
                  </h1>
                  <p className="text-xl text-gray-200 max-w-4xl mx-auto mb-12 leading-relaxed">
                    Empowering Chartered Accountants, Finance Experts & Business Professionals with Career Opportunities That Truly Match Their Potential.
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                    <button
                      onClick={() => window.location.href = '/contact'}
                      className="bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-colors duration-200"
                    >
                      Submit Your Resume
                    </button>
                    <button
                      onClick={() => window.location.href = '/about'}
                      className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition-colors duration-200"
                    >
                      Learn About Us
                    </button>
                  </div>
                </div>

      </div>
    </section>
  )
}
