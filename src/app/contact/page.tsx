'use client'

import Navbar from '@/components/Navbar'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Contact() {

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-16 pb-20 bg-gradient-to-br from-primary via-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight mb-8">
              Contact <span className="text-accent">Us</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
              We're here to connect with you and help you take the next step toward your future.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Side - Content */}
            <div>
              <h2 className="text-4xl font-bold text-primary mb-8">
                We're Here to Connect With You
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                At Think FWD Consulting Services, your journey matters to us. Whether you're a professional looking for your next career move or a business seeking the right talent, we're ready to guide you every step of the way. Our team values clear communication, timely support, and building long-term relationships that create real success.
              </p>

              {/* How We Can Help Section */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-primary mb-6">How We Can Help You</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                        <span className="text-accent text-lg">📌</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-2">Job Seekers</h4>
                      <p className="text-gray-700">Submit your resume or reach out to explore opportunities in accounting, finance, taxation, and business consulting.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                        <span className="text-accent text-lg">📌</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-2">Employers</h4>
                      <p className="text-gray-700">Let's discuss your hiring needs and connect you with professionals who can drive growth and impact.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                        <span className="text-accent text-lg">📌</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-2">General Inquiries</h4>
                      <p className="text-gray-700">Have questions about our services? We're just a message away.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-primary mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <a href="mailto:contact@thinkfwdconsulting.com" className="text-lg font-semibold text-primary hover:text-accent transition-colors">
                        contact@thinkfwdconsulting.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <a href="tel:408-507-8863" className="text-lg font-semibold text-primary hover:text-accent transition-colors">
                        408-507-8863
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Contact Form */}
            <div>
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-primary mb-2">Contact Form</h3>
                <p className="text-gray-600">Fill out the form below and we'll get back to you as soon as possible.</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Let's Think Forward Together
          </h2>
          <p className="text-xl text-gray-200 max-w-4xl mx-auto leading-relaxed mb-12">
            Reach out today and take the next step toward your future. We're here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-accent text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-600 transition-colors duration-200"
            >
              Back to Home
            </button>
            <button 
              onClick={() => window.location.href = '/about'}
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-primary transition-colors duration-200"
            >
              Learn About Us
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
