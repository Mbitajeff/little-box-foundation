import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
            <img 
              src="/logo.png" 
              alt="Little Box Foundation Logo" 
              className="h-14 w-auto hover:opacity-90 transition-opacity drop-shadow-sm"
            />
            </div>
            
            {/* Navigation Links */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <Link
                  href="/"
                  className="text-[#8B4513] hover:text-[#1E3A8A] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="text-gray-700 hover:text-[#1E3A8A] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/what-we-do"
                  className="text-gray-700 hover:text-[#1E3A8A] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  What We Do
                </Link>
                <Link
                  href="/get-involved"
                  className="text-gray-700 hover:text-[#1E3A8A] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Get Involved
                </Link>
                <Link
                  href="/contact"
                  className="text-gray-700 hover:text-[#1E3A8A] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Contact
                </Link>
              </div>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-gray-700 hover:text-[#1E3A8A] focus:outline-none focus:text-[#1E3A8A]">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#8B4513] to-[#1E3A8A] text-white py-20 px-4 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/community-gathering.png" 
            alt="Community gathering" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center z-10">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <img 
              src="/logo.png" 
              alt="Little Box Foundation Logo" 
              className="h-32 w-auto drop-shadow-lg hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight drop-shadow-lg">
            It Starts with a Box, But It Becomes a Movement
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 font-light">
            Of Hope, Healing, and Human Connection.
          </p>
          <p className="text-lg mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed">
          Little Box Foundation is a community-based organization (CBO) rooted in Kangemi, Nairobi. 
          We serve individuals and families across Nairobi who are often overlooked especially those facing economic hardship, emotional distress, or social isolation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-involved"
              className="bg-white text-[#8B4513] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Donate Now
            </Link>
            <Link
              href="/get-involved"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#8B4513] transition-colors"
            >
              Join Our Outreach
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Preview Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Our Mission
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8 max-w-4xl mx-auto">
              To restore dignity and spark hope through consistent, compassionate outreach. Little Box Foundation exists to serve children, youth, and families in Nairobi by meeting basic needs, creating safe spaces, and building human connection.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">The Inspiration</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Little Box Foundation was born from a personal moment of reflection a time when I felt buried by burdens and unaware of the quiet beauty and impact around me. My mental space felt heavy, not because I lacked strength, but because I kept pouring from an empty cup.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                It was only when I reached out to fill someone else&apos;s cup that I realized mine began to refill too. This simple truth that healing flows through giving became the heartbeat of our mission.
              </p>
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-[#8B4513]">
                <p className="text-gray-700 italic">
                  &quot;We don&apos;t just treat mental health; we elevate lives through presence, compassion, and consistent outreach. Our work is rooted in the belief that dignity begins with being seen, heard, and supported.&quot;
                </p>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">The Need in Kenya</h3>
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-[#8B4513] mb-2">37%</div>
                  <p className="text-gray-700">of therapy sessions reference lack of access to qualified professionals, especially in rural areas</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-[#8B4513] mb-2">50-60</div>
                  <p className="text-gray-700">Mental Health Quotient (MHQ) scores indicating moderate distress and need for stronger support systems</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-[#8B4513] mb-2">Kangemi</div>
                  <p className="text-gray-700">Our community base in Nairobi, serving individuals and families often overlooked</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link
              href="/about"
              className="inline-block bg-[#1E3A8A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
            >
              Learn More About Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            What We Do
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Community Outreach */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-[#8B4513] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Community Outreach</h3>
              <p className="text-gray-600">Visiting children&apos;s homes, care centers, and hospitals to offer emotional support, mentorship, and companionship.</p>
            </div>

            {/* Feeding Programs */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-[#8B4513] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Feeding Programs</h3>
              <p className="text-gray-600">Organizing food drives, distributing meal boxes, and supporting families facing food insecurity.</p>
            </div>

            {/* Clothing Drives */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-[#8B4513] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Clothing Drives</h3>
              <p className="text-gray-600">Providing seasonal clothing, shoes, and hygiene essentials to children and adults in need.</p>
            </div>

            {/* Youth Empowerment */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-[#8B4513] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Youth Empowerment</h3>
              <p className="text-gray-600">Hosting mentorship sessions, creative workshops, and digital literacy programs to help young people build confidence and skills.</p>
            </div>

            {/* Mental Wellness Support */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-[#8B4513] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Mental Wellness Support</h3>
              <p className="text-gray-600">Creating safe spaces for conversation, reflection, and peer support especially for youth and caregivers.</p>
            </div>

            {/* Emergency Relief */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
              <div className="w-12 h-12 bg-[#8B4513] rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Emergency Relief</h3>
              <p className="text-gray-600">Responding to urgent needs with care packs, shelter items, and community mobilization during crises.</p>
            </div>
          </div>
          
          {/* Additional Program */}
          <div className="mt-8 flex justify-center">
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 max-w-md">
              <div className="w-12 h-12 bg-[#8B4513] rounded-lg flex items-center justify-center mb-4 mx-auto">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">Volunteer Mobilization</h3>
              <p className="text-gray-600 text-center">Engaging local volunteers to lead outreach events, build networks, and amplify impact across Nairobi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Goals Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Our Vision</h2>
              <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-[#8B4513]">
                <p className="text-lg text-gray-700 leading-relaxed italic">
                  A Kenya where every person regardless of background or circumstance feels seen, supported, and empowered. We envision communities lit by kindness, where outreach is not an event but a way of life.
                </p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Our Goals</h2>
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
                  <div className="w-8 h-8 bg-[#8B4513] rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <p className="text-gray-700">To reach and uplift vulnerable individuals, especially children and youth, through consistent community outreach.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
                  <div className="w-8 h-8 bg-[#8B4513] rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <p className="text-gray-700">To restore dignity by meeting basic needs food, clothing, emotional support with empathy and care.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
                  <div className="w-8 h-8 bg-[#8B4513] rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <p className="text-gray-700">To create safe spaces for mental wellness, mentorship, and personal growth.</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm flex items-start">
                  <div className="w-8 h-8 bg-[#8B4513] rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                    <span className="text-white font-bold text-sm">4</span>
                  </div>
                  <p className="text-gray-700">To expand our impact across Nairobi and eventually throughout Kenya, one box at a time.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Impact in Action
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Children Hearts Photo */}
            <div className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="/children-hearts.png" 
                alt="Children making heart shapes" 
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold text-lg mb-2">Community Love</h3>
                  <p className="text-sm">Children expressing love and unity through heart gestures</p>
                </div>
              </div>
            </div>

            {/* Meal Time Photo */}
            <div className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="/meal-time.png" 
                alt="Children praying before meal" 
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold text-lg mb-2">Feeding Programs</h3>
                  <p className="text-sm">Children sharing gratitude and nourishment together</p>
                </div>
              </div>
            </div>

            {/* Water Joy Photo */}
            <div className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="/water-joy.png" 
                alt="Child with water" 
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold text-lg mb-2">Clean Water Access</h3>
                  <p className="text-sm">Pure joy from access to clean, safe water</p>
                </div>
              </div>
            </div>

            {/* Jesus Love Photo */}
            <div className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="/jesus-love.png" 
                alt="Children with Jesus is Love sign" 
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold text-lg mb-2">Faith & Hope</h3>
                  <p className="text-sm">Children sharing messages of love and faith</p>
                </div>
              </div>
            </div>

            {/* Community Gathering Photo */}
            <div className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-shadow md:col-span-2">
              <img 
                src="/community-gathering.png" 
                alt="Community gathering" 
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-semibold text-lg mb-2">Community Unity</h3>
                  <p className="text-sm">Young adults coming together in Nairobi, spreading peace and hope</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-[#1E3A8A] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Every act of kindness lights a path forward.
          </h2>
          <Link
            href="/get-involved"
            className="bg-white text-[#1E3A8A] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg inline-block"
          >
            Get Involved
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Contact Details */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
              <div className="space-y-2">
                <p className="text-gray-300">📧 info@littleboxfoundation.org</p>
                <p className="text-gray-300">📞 +254 762332742 </p>
                <p className="text-gray-300">📍 Kangemi, Nairobi, Kenya</p>
              </div>
            </div>
            
            {/* Donation Information */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Donate</h3>
              <div className="space-y-3">
                <div className="bg-[#8B4513] p-4 rounded-lg">
                  <p className="font-semibold text-sm mb-1">M-Pesa Pochi la biashara:</p>
                  <p className="text-lg font-bold">0740642081</p>
                  <p className="text-xs text-gray-300 mt-1">Use your phone to send a donation directly</p>
                </div>
                <div className="bg-[#1E3A8A] p-4 rounded-lg">
                  <p className="font-semibold text-sm mb-1">PayPal:</p>
                  <p className="text-sm text-gray-300">For international payments</p>
                </div>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Get Involved</h3>
              <div className="space-y-2">
                <Link href="/get-involved" className="block text-gray-300 hover:text-white transition-colors">
                  Volunteer
                </Link>
                <Link href="/get-involved" className="block text-gray-300 hover:text-white transition-colors">
                  Partner With Us
                </Link>
                <Link href="/what-we-do" className="block text-gray-300 hover:text-white transition-colors">
                  Our Programs
                </Link>
                <Link href="/about" className="block text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </div>
            </div>
            
            {/* Social Media */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-[#8B4513] rounded-lg flex items-center justify-center hover:bg-[#1E3A8A] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-[#8B4513] rounded-lg flex items-center justify-center hover:bg-[#1E3A8A] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-[#8B4513] rounded-lg flex items-center justify-center hover:bg-[#1E3A8A] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 The Little Box Foundation. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}