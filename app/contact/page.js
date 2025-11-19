export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-[#8B4513] mb-6">
          Contact Us
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          We would love to hear from you — whether you have a question, a
          partnership idea, or a desire to serve with us in Nairobi.
        </p>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Reach Out Directly
          </h2>
          <p className="text-gray-700 mb-2">
            📧{" "}
            <a
              href="mailto:info@littleboxfoundation.org"
              className="text-[#1E3A8A] hover:underline"
            >
              info@littleboxfoundation.org
            </a>
          </p>
          <p className="text-gray-700 mb-2">
            📞 +254 762332742 (WhatsApp available)
          </p>
          <p className="text-gray-700">
            📍 Kangemi, Nairobi, Kenya
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Send Us a Message
          </h2>
          <p className="text-gray-700 mb-4">
            This is a simple contact section. In a future version, we can add a
            working form that sends messages directly to your email.
          </p>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />
            </div>
            <textarea
              rows={4}
              placeholder="Your message"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
            />
            <button className="bg-[#1E3A8A] text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-blue-800 transition-colors">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}


