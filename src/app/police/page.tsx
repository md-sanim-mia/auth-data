"use client"

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-500 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">
        {/* Header */}
        <header className="text-center border-b border-gray-200 pb-8 mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent mb-4">
            Privacy Policy for Facial Login
          </h1>
          <p className="text-gray-600 text-lg">
            <strong>Last Updated:</strong> December 2024
          </p>
        </header>

        {/* Information Collection */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-purple-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Information Collection</h2>
          <p className="text-gray-600 mb-4">We collect the following information through Instagram authentication:</p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Instagram Username</li>
            <li>Profile Picture URL</li>
            <li>Account Type (Personal/Business)</li>
            <li>Authentication Tokens</li>
          </ul>
        </section>

        {/* Use of Information */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-blue-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Use of Information</h2>
          <p className="text-gray-600 mb-4">We use this information to:</p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Provide secure login functionality</li>
            <li>Personalize your user experience</li>
            <li>Maintain app security</li>
          </ul>
        </section>

        {/* Data Storage */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-green-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">3. Data Storage</h2>
          <p className="text-gray-600">
            Your data is stored securely and is not shared with third parties.
          </p>
        </section>

        {/* Contact Information */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-yellow-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Contact Information</h2>
          <p className="text-gray-600">
            For privacy-related concerns, contact us at:{' '}
            <strong className="text-purple-600">sksanim619@gmail.com</strong>
          </p>
        </section>

        {/* Changes to Policy */}
        <section className="p-6 bg-gray-50 rounded-xl border-l-4 border-red-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Changes to This Policy</h2>
          <p className="text-gray-600">
            We may update this privacy policy periodically.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;