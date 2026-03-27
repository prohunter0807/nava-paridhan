'use client';

import Link from 'next/link';
import { ArrowLeft, Shield, Lock, Eye, Database, UserCheck, Bell } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        
        <Link href="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold mb-6">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-8 md:p-12">
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Shield size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-gray-900">Privacy Policy</h1>
              <p className="text-gray-600 mt-1">Last updated: {new Date().toLocaleDateString('en-IN')}</p>
            </div>
          </div>

          <div className="prose prose-blue max-w-none space-y-8">
            
            {/* INTRODUCTION */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">1. Introduction</h2>
              <p className="text-gray-700 leading-relaxed">
                At Nava Paridhan, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.
              </p>
            </section>

            {/* INFORMATION WE COLLECT */}
            <section className="flex gap-4">
              <Database className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">2. Information We Collect</h2>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">Personal Information:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                  <li>Name and contact details (email, phone number)</li>
                  <li>Billing and shipping address</li>
                  <li>Payment information (processed securely)</li>
                  <li>Order history and purchase preferences</li>
                </ul>

                <h3 className="text-xl font-bold text-gray-900 mb-3">Automatically Collected Information:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>IP address and browser type</li>
                  <li>Device information and operating system</li>
                  <li>Pages visited and time spent on site</li>
                  <li>Referring website addresses</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </section>

            {/* HOW WE USE YOUR INFORMATION */}
            <section className="flex gap-4">
              <UserCheck className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">3. How We Use Your Information</h2>
                <p className="text-gray-700 leading-relaxed mb-3">We use the information we collect to:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Process and fulfill your orders</li>
                  <li>Send order confirmations and updates</li>
                  <li>Improve our products and services</li>
                  <li>Personalize your shopping experience</li>
                  <li>Respond to customer service requests</li>
                  <li>Send promotional emails (with your consent)</li>
                  <li>Detect and prevent fraud</li>
                  <li>Analyze website usage and trends</li>
                </ul>
              </div>
            </section>

            {/* SHARING YOUR INFORMATION */}
            <section className="flex gap-4">
              <Eye className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">4. Sharing Your Information</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  We do not sell or rent your personal information. We may share your information with:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li><strong>Service Providers:</strong> Payment processors, shipping companies, email services</li>
                  <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                  <li><strong>Business Transfers:</strong> In case of merger, acquisition, or asset sale</li>
                </ul>
              </div>
            </section>

            {/* DATA SECURITY */}
            <section className="flex gap-4">
              <Lock className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">5. Data Security</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  We implement appropriate technical and organizational measures to protect your personal information:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>SSL encryption for data transmission</li>
                  <li>Secure payment processing through trusted gateways</li>
                  <li>Regular security audits and updates</li>
                  <li>Access controls and authentication</li>
                  <li>Employee training on data protection</li>
                </ul>
              </div>
            </section>

            {/* COOKIES */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">6. Cookies & Tracking</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                We use cookies and similar technologies to enhance your experience:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li><strong>Essential Cookies:</strong> Required for website functionality</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how you use our site</li>
                <li><strong>Marketing Cookies:</strong> Used to show relevant advertisements</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-3">
                You can control cookies through your browser settings.
              </p>
            </section>

            {/* YOUR RIGHTS */}
            <section className="flex gap-4">
              <Bell className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">7. Your Rights</h2>
                <p className="text-gray-700 leading-relaxed mb-3">You have the right to:</p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate or incomplete data</li>
                  <li>Request deletion of your data</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Withdraw consent at any time</li>
                  <li>Request a copy of your data</li>
                </ul>
              </div>
            </section>

            {/* DATA RETENTION */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">8. Data Retention</h2>
              <p className="text-gray-700 leading-relaxed">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law. Order information is kept for 7 years for accounting and legal purposes.
              </p>
            </section>

            {/* CHILDREN'S PRIVACY */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">9. Children's Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                Our website is not intended for children under 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
              </p>
            </section>

            {/* THIRD-PARTY LINKS */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">10. Third-Party Links</h2>
              <p className="text-gray-700 leading-relaxed">
                Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. Please review their privacy policies before providing any information.
              </p>
            </section>

            {/* CHANGES TO POLICY */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">11. Changes to This Policy</h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page and updating the "Last updated" date.
              </p>
            </section>

            {/* CONTACT */}
            <section className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <h2 className="text-2xl font-black text-gray-900 mb-4">12. Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                For questions about this Privacy Policy or to exercise your rights, contact us:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Email:</strong> <a href="mailto:privacy@navaparidhan.com" className="text-blue-600 hover:underline">privacy@navaparidhan.com</a></li>
                <li><strong>Phone:</strong> <a href="tel:+919876543210" className="text-blue-600 hover:underline">+91 98765 43210</a></li>
                <li><strong>Address:</strong> 123, MG Road, Bangalore, Karnataka - 560001</li>
              </ul>
            </section>

          </div>

          <div className="mt-8 pt-8 border-t-2 border-gray-200 text-center">
            <p className="text-gray-600">
              By using our website, you consent to our Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}