import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold text-primary mb-8">Terms & Conditions</h1>
          
          <p className="text-gray-600 mb-6">
            <strong>Last updated:</strong> January 2025
          </p>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-700 mb-4">
                By accessing and using the services provided by Think FWD Consulting Services ("Company", 
                "we", "us", or "our"), you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">2. Services Description</h2>
              <p className="text-gray-700 mb-4">
                Think FWD Consulting Services provides professional consulting services including but not limited to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Business consulting and advisory services</li>
                <li>Financial planning and analysis</li>
                <li>Tax preparation and planning</li>
                <li>Wealth management advisory</li>
                <li>CPA and financial professional services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">3. Client Responsibilities</h2>
              <p className="text-gray-700 mb-4">
                As a client, you agree to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Provide accurate and complete information necessary for our services</li>
                <li>Timely provide all requested documents and materials</li>
                <li>Pay all fees and charges as agreed upon in our service agreement</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Maintain confidentiality of any proprietary information shared</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">4. Professional Standards</h2>
              <p className="text-gray-700 mb-4">
                Our services are provided in accordance with professional standards and applicable regulations. 
                We maintain appropriate licenses and certifications as required by law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">5. Confidentiality</h2>
              <p className="text-gray-700 mb-4">
                We maintain strict confidentiality regarding all client information and business matters. 
                We will not disclose any confidential information without your express written consent, 
                except as required by law or professional standards.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">6. Fees and Payment</h2>
              <p className="text-gray-700 mb-4">
                Service fees will be outlined in our engagement letter or service agreement. Payment terms 
                and methods will be specified in the agreement. Late payments may be subject to additional charges.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">7. Limitation of Liability</h2>
              <p className="text-gray-700 mb-4">
                Our liability for any claims arising from our services is limited to the fees paid for the 
                specific services in question. We are not liable for any indirect, incidental, or consequential damages.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">8. Intellectual Property</h2>
              <p className="text-gray-700 mb-4">
                All materials, methodologies, and intellectual property developed or used in providing our 
                services remain our property unless otherwise specified in writing.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">9. Termination</h2>
              <p className="text-gray-700 mb-4">
                Either party may terminate our services with written notice. Upon termination, you remain 
                responsible for all fees incurred up to the termination date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">10. Governing Law</h2>
              <p className="text-gray-700 mb-4">
                These terms are governed by the laws of [Your State/Country]. Any disputes will be resolved 
                through binding arbitration or in the courts of [Your Jurisdiction].
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">11. Changes to Terms</h2>
              <p className="text-gray-700 mb-4">
                We reserve the right to modify these terms at any time. Changes will be effective immediately 
                upon posting on our website. Continued use of our services constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-primary mb-4">12. Contact Information</h2>
              <p className="text-gray-700 mb-4">
                For questions regarding these terms and conditions, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>Email:</strong> contact@thinkfwdconsulting.com
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Phone:</strong> 408-507-8863
                </p>
                <p className="text-gray-700">
                  <strong>Address:</strong> Think FWD Consulting Services<br />
                  [Your Business Address]
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
