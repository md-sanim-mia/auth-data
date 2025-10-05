import React from 'react';

const DataDeletion = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 to-blue-400 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12">
        {/* Header */}
        <header className="text-center border-b border-gray-200 pb-8 mb-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent mb-4">
            Data Deletion Instructions
          </h1>
          <p className="text-gray-600 text-xl">Facial Login Application</p>
        </header>

        {/* How to Request Data Deletion */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-cyan-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Request Data Deletion</h2>
          <p className="text-gray-600 mb-6">
            To request deletion of your personal data from our systems, please follow these steps:
          </p>
          
          {/* Steps */}
          <div className="space-y-6">
            {/* Step 1 */}
            <div className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Send Email Request</h3>
                <p className="text-gray-600 mb-1">Email us at: <strong className="text-cyan-600">sksanim619@gmail.com</strong></p>
                <p className="text-gray-600">Subject: "Data Deletion Request"</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Provide Information</h3>
                <p className="text-gray-600">Include your Instagram username and email associated with the account.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Verification</h3>
                <p className="text-gray-600">We may contact you to verify your identity before processing the request.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex items-start space-x-4 p-4 bg-white rounded-lg border border-gray-200">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                4
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Confirmation</h3>
                <p className="text-gray-600">You will receive confirmation once your data has been deleted (within 30 days).</p>
              </div>
            </div>
          </div>
        </section>

        {/* What Data We Delete */}
        <section className="mb-8 p-6 bg-gray-50 rounded-xl border-l-4 border-blue-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">What Data We Delete</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Instagram profile information</li>
            <li>Authentication tokens</li>
            <li>User account data</li>
            <li>Any stored session information</li>
          </ul>
        </section>

        {/* Contact Information */}
        <section className="p-6 bg-gray-50 rounded-xl border-l-4 border-indigo-500 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h2>
          <p className="text-gray-600 mb-6">For any questions regarding data deletion, contact us at:</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg border border-gray-200">
              <p className="text-lg">📧</p>
              <p className="font-semibold text-gray-800">Email</p>
              <p className="text-cyan-600">sksanim619@gmail.com</p>
            </div>
            
            <div className="p-4 bg-white rounded-lg border border-gray-200">
              <p className="text-lg">⏰</p>
              <p className="font-semibold text-gray-800">Response Time</p>
              <p className="text-gray-600">Within 48 hours</p>
            </div>
            
            <div className="p-4 bg-white rounded-lg border border-gray-200">
              <p className="text-lg">🗓️</p>
              <p className="font-semibold text-gray-800">Deletion Timeframe</p>
              <p className="text-gray-600">Within 30 days</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DataDeletion;