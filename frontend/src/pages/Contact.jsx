import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      {/* Page Header */}
      <div className="max-w-4xl mx-auto mb-8 text-center">
        <h1 className="text-4xl font-bold text-blue-700 mt-4">
          ALPHA HEALTHCARE & WELLNESS
        </h1>
        <p className="text-gray-600 mt-2 text-sm">
          We're here to support your wellness journey
        </p>
      </div>

      {/* Contact Card */}
      <div className="bg-white shadow-xl rounded-xl p-8 max-w-3xl mx-auto">

        <p className="text-gray-700 text-center mb-8">
          Reach out anytime for appointments, technical support, or general queries.
        </p>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Email */}
          <div className="bg-blue-50 p-5 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold text-blue-700 mb-2">
              📧 Email Support
            </h2>
            <p className="text-gray-800">support@alphahealth.com</p>
          </div>

          {/* Phone */}
          <div className="bg-blue-50 p-5 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold text-blue-700 mb-2">
              📞 Phone Support
            </h2>
            <p className="text-gray-800">+91 98765 43210</p>
            <p className="text-sm text-gray-500">Mon–Sat · 9:00 AM – 6:00 PM</p>
          </div>

          {/* WhatsApp */}
          <div className="bg-green-50 p-5 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold text-green-700 mb-2">
              💬 WhatsApp
            </h2>
            <p className="text-gray-800">+91 98765 43210</p>
          </div>

          {/* Address */}
          <div className="bg-yellow-50 p-5 rounded-lg shadow-sm">
            <h2 className="text-xl font-semibold text-yellow-700 mb-2">
              📍 Office Address
            </h2>
            <p className="text-gray-800">
              Alpha Healthcare & Wellness <br />
              Bengaluru, Karnataka, India
            </p>
          </div>

        </div>

        {/* Social Links */}
        <div className="mt-10 text-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            🌐 Connect With Us
          </h2>

          <div className="flex items-center justify-center gap-6">
            <a href="#" className="text-blue-600 hover:underline">Instagram</a>
            <a href="#" className="text-blue-600 hover:underline">Facebook</a>
            <a href="#" className="text-blue-600 hover:underline">LinkedIn</a>
          </div>
        </div>

      </div>
    </div>
  );
}
