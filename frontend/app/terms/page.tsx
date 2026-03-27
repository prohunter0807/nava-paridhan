'use client';

import Link from 'next/link';
import { ArrowLeft, FileText, Shield, Package, CreditCard, RefreshCw } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        
        <Link href="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold mb-6">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-8 md:p-12">
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
              <FileText size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-orange-900">Terms & Conditions</h1>
              <p className="text-gray-600 mt-1">Last updated: {new Date().toLocaleDateString('en-IN')}</p>
            </div>
          </div>

          <div className="prose prose-orange max-w-none space-y-8">
            
            {/* INTRODUCTION */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">1. Introduction</h2>
              <p className="text-gray-700 leading-relaxed">
                Welcome to Nava Paridhan. These Terms and Conditions govern your use of our website and the purchase of products. By accessing or using our website, you agree to be bound by these terms.
              </p>
            </section>

            {/* DEFINITIONS */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">2. Definitions</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li><strong>"Website"</strong> refers to navaparidhan.com</li>
                <li><strong>"We", "Us", "Our"</strong> refers to Nava Paridhan</li>
                <li><strong>"You", "Your"</strong> refers to the user or customer</li>
                <li><strong>"Products"</strong> refers to items available for purchase on our website</li>
              </ul>
            </section>

            {/* USE OF WEBSITE */}
            <section className="flex gap-4">
              <Shield className="text-orange-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">3. Use of Website</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  You may use our website for lawful purposes only. You agree not to:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Use the website in any way that violates applicable laws</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                  <li>Transmit any viruses or malicious code</li>
                  <li>Engage in any activity that disrupts the website</li>
                  <li>Use automated systems to access the website without permission</li>
                </ul>
              </div>
            </section>

            {/* PRODUCT INFORMATION */}
            <section className="flex gap-4">
              <Package className="text-orange-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">4. Product Information</h2>
                <p className="text-gray-700 leading-relaxed">
                  We strive to display product colors and images as accurately as possible. However, actual colors may vary slightly due to screen settings and lighting conditions. All products are subject to availability.
                </p>
              </div>
            </section>

            {/* PRICING */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">5. Pricing & Payment</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>All prices are listed in Indian Rupees (₹)</li>
                <li>Prices are subject to change without notice</li>
                <li>We accept UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery</li>
                <li>Payment must be completed before order processing</li>
                <li>All transactions are secure and encrypted</li>
              </ul>
            </section>

            {/* ORDERS */}
            <section className="flex gap-4">
              <CreditCard className="text-orange-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">6. Orders & Delivery</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  <strong>Order Acceptance:</strong> Your order is confirmed once you receive an order confirmation email.
                </p>
                <p className="text-gray-700 leading-relaxed mb-3">
                  <strong>Delivery Time:</strong> Orders are typically delivered within 3-7 business days depending on location.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Shipping Charges:</strong> Free shipping on orders above ₹1,000. ₹50 for orders below ₹1,000.
                </p>
              </div>
            </section>

            {/* RETURNS & REFUNDS */}
            <section className="flex gap-4">
              <RefreshCw className="text-orange-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">7. Returns & Refunds</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  <strong>Return Policy:</strong> You may return products within 7 days of delivery if:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-3">
                  <li>Product is damaged or defective</li>
                  <li>Wrong product was delivered</li>
                  <li>Product is unused with original tags</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Refund Process:</strong> Refunds are processed within 7-10 business days after return verification.
                </p>
              </div>
            </section>

            {/* LIABILITY */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">8. Limitation of Liability</h2>
              <p className="text-gray-700 leading-relaxed">
                Nava Paridhan shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our website or products. Our total liability shall not exceed the purchase price of the product.
              </p>
            </section>

            {/* INTELLECTUAL PROPERTY */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">9. Intellectual Property</h2>
              <p className="text-gray-700 leading-relaxed">
                All content on this website, including text, graphics, logos, images, and software, is the property of Nava Paridhan and protected by copyright laws. Unauthorized use is prohibited.
              </p>
            </section>

            {/* MODIFICATIONS */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">10. Modifications</h2>
              <p className="text-gray-700 leading-relaxed">
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Continued use of the website constitutes acceptance of modified terms.
              </p>
            </section>

            {/* GOVERNING LAW */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">11. Governing Law</h2>
              <p className="text-gray-700 leading-relaxed">
                These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Bangalore, Karnataka.
              </p>
            </section>

            {/* CONTACT */}
            <section className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6">
              <h2 className="text-2xl font-black text-gray-900 mb-4">12. Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                For questions about these Terms & Conditions, please contact us:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Email:</strong> <a href="mailto:support@navaparidhan.com" className="text-orange-600 hover:underline">support@navaparidhan.com</a></li>
                <li><strong>Phone:</strong> <a href="tel:+919876543210" className="text-orange-600 hover:underline">+91 98765 43210</a></li>
                <li><strong>Address:</strong> 123, Divine Plaza, Andheri East, Mumbai, Maharashtra - 400069</li>
              </ul>
            </section>

          </div>

          <div className="mt-8 pt-8 border-t-2 border-gray-200 text-center">
            <p className="text-gray-600">
              By using our website, you acknowledge that you have read and understood these Terms & Conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}