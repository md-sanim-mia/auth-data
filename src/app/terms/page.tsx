import React from 'react';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 to-orange-400 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">
        {/* Header */}
        <header className="text-center border-b border-gray-200 pb-8 mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent mb-4">
            Terms of Service - Facial Login
          </h1>
          <p className="text-gray-600 text-lg">
            <strong>Effective Date:</strong> December 2024
          </p>
        </header>

        {/* Acceptance of Terms */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-pink-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-600">
            By accessing and using Facial Login, you accept and agree to be bound by the terms and provision of this agreement.
          </p>
        </section>

        {/* Use License */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-orange-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Use License</h2>
          <p className="text-gray-600">
            Permission is granted to temporarily use Facial Login for personal, non-commercial transitory viewing only.
          </p>
        </section>

        {/* User Account */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-yellow-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">3. User Account</h2>
          <p className="text-gray-600 mb-4">When you create an account with us, you must provide accurate and complete information.</p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>You are responsible for safeguarding your account</li>
            <li>You must notify us immediately of any security breach</li>
            <li>You may not use others' accounts without permission</li>
          </ul>
        </section>

        {/* Instagram Authentication */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-purple-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Instagram Authentication</h2>
          <p className="text-gray-600 mb-4">By using Instagram login, you agree to:</p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Share basic profile information with our application</li>
            <li>Comply with Instagram's Terms of Service</li>
            <li>Understand that we only access necessary data for authentication</li>
          </ul>
        </section>

        {/* Contact Information */}
        <section className="p-6 bg-gray-50 rounded-xl border-l-4 border-blue-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Contact Information</h2>
          <p className="text-gray-600">
            For any questions about these Terms, please contact us at:{' '}
            <strong className="text-pink-600">sksanim619@gmail.com</strong>
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;