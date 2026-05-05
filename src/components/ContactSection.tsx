import ContactForm from './ContactForm'

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Contact Us</h2>
          <p className="text-lg text-gray-600">
            Ready to take the next step? Submit your resume or hire top talent today.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
