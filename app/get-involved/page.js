export default function GetInvolvedPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-[#8B4513] mb-6">
          Get Involved
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          Every act of kindness lights a path forward. Whether you choose to
          give, volunteer, or partner with us, you become part of a movement
          of hope, healing, and human connection.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Donate</h2>
          <p className="text-gray-700 mb-3">
            Your giving helps us reach children, youth, and families with food,
            clothing, mental wellness support, and safe community spaces.
          </p>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 space-y-3">
            <div>
              <p className="font-semibold text-sm text-gray-800">
                M-Pesa Pochi la biashara:
              </p>
              <p className="text-lg font-bold text-[#8B4513]">
                0740642081
              </p>
              <p className="text-xs text-gray-500">
                Use your phone to send a donation directly every shilling counts.
              </p>
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-800">PayPal:</p>
              <p className="text-sm text-gray-600">
                For international payments.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">
            Volunteer
          </h2>
          <p className="text-gray-700 mb-3">
            Join our outreach events in Kangemi and across Nairobi. Help with
            packing, distribution, mentorship, or creative workshops. We welcome
            all skills — from photography and writing to tech and logistics.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">
            Partner With Us
          </h2>
          <p className="text-gray-700 mb-3">
            We collaborate with schools, businesses, churches, and other CBOs
            for donation drives, CSR programs, and community events. If you&apos;d
            like to sponsor a program or co-host an outreach, we&apos;d love to
            connect.
          </p>
        </section>
      </div>
    </main>
  );
}


