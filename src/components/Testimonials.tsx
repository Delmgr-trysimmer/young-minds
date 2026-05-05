'use client'

import { useState } from 'react'

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Nancy R.",
      content: "I have used James Larsen as my CPA for many years and am confident in his work ethic and tax knowledge.",
      avatar: "N"
    },
    {
      name: "Kyle T.",
      content: "With our prior accountant we didn't feel we were receiving adequate tax guidance and felt we were always paying more than our fair share of taxes. We have been very pleased with the service we have received with Adam Ripperdan. He has taken the time to review in detail our current situation and upcoming plans. With that information he has helped us create tax strategies for our businesses, investments, and personal taxes that not only help us save on taxes but also helps us plan for the future. I highly recommend Think FWD CPAs.",
      avatar: "K"
    },
    {
      name: "Patrick W.",
      content: "I was referred to Max by a friend who is also a small business owner. I was definitely in need of direction when it came to my finances. After speaking with Max I was able to understand how I can be efficient in the accounting side of my business and he and his team is there to guide me every step of the way. I'm now confident I have the right team watching my books I highly recommend Max and Think FWD CPAs.",
      avatar: "P"
    },
    {
      name: "Marisa M.",
      content: "I had the pleasure of working with Stella and she was absolutely incredible. I had received what I suspected was bad advice from a previous tax preparer, and I was looking for another professional opinion on a specific tax situation. I found Think FWD and Stella and I couldn't be happier. Stella confirmed what I had suspected about the previous tax situation being handled incorrectly by my former preparer at a different firm, and helped me fix the problem. Stella was prompt, exceedingly professional, and actually took the time to explain everything. Prices for services are fair. I am thrilled to have found a knowledgeable, trustworthy tax advisor and I look forward to continue working with Stella in the future.",
      avatar: "M"
    },
    {
      name: "Susan H.",
      content: "Megan, Kim and staff were very prompt filing our business and personal taxes. The secure email site to upload our documents was very user friendly. The staff was also extremely prompt answering our questions through email and on the phone. In addition, Megan met with us personally a couple of times several months in advance to map out a plan for our business and personal taxes. Thank you all!",
      avatar: "S"
    },
    {
      name: "Quinn R.",
      content: "We signed on with Adam's accounting group after bouncing around trying to find the right 'fit' with other companies. I knew immediately that we found what we needed when Adam took the time to sit down and talk to me about my business, my plans, my goals and where I wanted my company to be in the next 2, 5, 10 years. Adam and his team are responsive - and by that, I mean proactive - which is probably the single best reason to use Think FWD. After 8 years and 3 different accounting firms we found what we need with Think FWD.",
      avatar: "Q"
    }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-8">
            What Our Clients Say
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-xl font-bold">
                  {testimonials[currentTestimonial].avatar}
                </span>
              </div>
              <blockquote className="text-lg text-gray-700 mb-6 italic">
                "{testimonials[currentTestimonial].content}"
              </blockquote>
              <cite className="text-lg font-semibold text-primary">
                — {testimonials[currentTestimonial].name}
              </cite>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentTestimonial ? 'bg-accent' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center mt-6 space-x-4">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors duration-200"
            >
              <svg className="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
