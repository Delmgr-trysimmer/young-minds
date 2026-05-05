'use client'

export default function FinalCTA() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-8">
          Your next step starts here.
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12">
          <button 
            onClick={() => window.location.href = '/contact'}
            className="w-full sm:w-auto bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-colors duration-200 flex items-center justify-center"
          >
            <span className="mr-2">👉</span>
            Submit Your Resume
          </button>
          <button 
            onClick={() => window.location.href = '/contact'}
            className="w-full sm:w-auto border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition-colors duration-200 flex items-center justify-center"
          >
            <span className="mr-2">👉</span>
            Hire Top Talent
          </button>
        </div>

        <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
          At Think FWD Consulting Services, we don't just match skills to jobs—we build careers, create partnerships, and open doors to possibilities that last a lifetime.
        </p>
        
        <p className="text-xl font-bold text-white mt-8">
          Think forward. Act today. Grow tomorrow.
        </p>
      </div>
    </section>
  )
}
