'use client';

import Link from 'next/link';
import { ArrowLeft, RefreshCw, CheckCircle, XCircle, Clock, CreditCard, AlertCircle } from 'lucide-react';

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        
        <Link href="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold mb-6">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-8 md:p-12">
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
              <RefreshCw size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-gray-900">Return & Refund Policy</h1>
              <p className="text-gray-600 mt-1">Last updated: {new Date().toLocaleDateString('en-IN')}</p>
            </div>
          </div>

          <div className="prose prose-purple max-w-none space-y-8">
            
            {/* RETURN WINDOW */}
            <section className="flex gap-4">
              <Clock className="text-purple-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">1. Return Window</h2>
                <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
                  <p className="text-2xl font-black text-purple-600 mb-2">7 Days Return Policy</p>
                  <p className="text-gray-700">
                    You have 7 days from the date of delivery to initiate a return request.
                  </p>
                </div>
              </div>
            </section>

            {/* ELIGIBLE RETURNS */}
            <section className="flex gap-4">
              <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">2. Eligible for Return</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  You can return products if:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Product is defective or damaged upon delivery</li>
                  <li>Wrong item was delivered</li>
                  <li>Product doesn't match description</li>
                  <li>Product is unused with original tags and packaging</li>
                  <li>No signs of wear or use</li>
                  <li>All accessories and freebies included</li>
                </ul>
              </div>
            </section>

            {/* NON-RETURNABLE */}
            <section className="flex gap-4">
              <XCircle className="text-red-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">3. Non-Returnable Items</h2>
                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    The following items cannot be returned:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Customized or personalized products</li>
                    <li>Innerwear and intimate apparel</li>
                    <li>Products without original tags or packaging</li>
                    <li>Items marked as "Final Sale" or "Non-Returnable"</li>
                    <li>Damaged due to misuse or negligence</li>
                    <li>Products used or washed</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* RETURN PROCESS */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">4. How to Return</h2>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Initiate Return Request</h3>
                    <p className="text-gray-700">Go to "My Orders" and click "Return" on the product you want to return.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Select Reason</h3>
                    <p className="text-gray-700">Choose the reason for return and provide details if required.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Schedule Pickup</h3>
                    <p className="text-gray-700">Our logistics partner will schedule a pickup from your address (FREE pickup).</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Quality Check</h3>
                    <p className="text-gray-700">Product will be inspected upon receipt at our warehouse.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">5</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Refund Initiated</h3>
                    <p className="text-gray-700">Once approved, refund will be processed within 7-10 business days.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* REFUND METHOD */}
            <section className="flex gap-4">
              <CreditCard className="text-purple-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">5. Refund Method</h2>
                <div className="space-y-4">
                  <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                    <h3 className="font-bold text-gray-900 mb-2">💳 Online Payments (UPI/Card/Net Banking)</h3>
                    <p className="text-gray-700">Refund to original payment method within 7-10 business days</p>
                  </div>

                  <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                    <h3 className="font-bold text-gray-900 mb-2">💵 Cash on Delivery</h3>
                    <p className="text-gray-700">Refund via bank transfer (provide bank details) within 7-10 business days</p>
                  </div>
                </div>
              </div>
            </section>

            {/* EXCHANGE */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">6. Exchange Policy</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Currently, we do not offer direct exchanges. If you want a different size, color, or product:
              </p>
              <ol className="list-decimal list-inside text-gray-700 space-y-2">
                <li>Return the original product following the return process</li>
                <li>Place a new order for the desired item</li>
                <li>Refund from return will be processed separately</li>
              </ol>
            </section>

            {/* DAMAGED PRODUCTS */}
            <section className="flex gap-4">
              <AlertCircle className="text-orange-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">7. Damaged or Defective Products</h2>
                <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6">
                  <p className="text-gray-700 leading-relaxed mb-3">
                    If you receive a damaged or defective product:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Contact us within 48 hours of delivery</li>
                    <li>Provide photos/videos of the damaged product</li>
                    <li>We'll arrange immediate pickup (FREE)</li>
                    <li>Priority refund or replacement</li>
                    <li>No questions asked policy for damaged goods</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* CANCELLATION */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">8. Order Cancellation</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                <strong>Before Shipping:</strong> You can cancel your order anytime before it's shipped. Full refund will be processed.
              </p>
              <p className="text-gray-700 leading-relaxed">
                <strong>After Shipping:</strong> Once shipped, you cannot cancel. You'll need to follow the return process after delivery.
              </p>
            </section>

            {/* CONTACT */}
            <section className="bg-purple-50 border-2 border-purple-200 rounded-xl p-6">
              <h2 className="text-2xl font-black text-gray-900 mb-4">9. Return Support</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                For return and refund queries, contact us:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Email:</strong> <a href="mailto:returns@navaparidhan.com" className="text-purple-600 hover:underline">returns@navaparidhan.com</a></li>
                <li><strong>Phone:</strong> <a href="tel:+919876543210" className="text-purple-600 hover:underline">+91 98765 43210</a></li>
                <li><strong>WhatsApp:</strong> <a href="https://wa.me/919876543210" className="text-purple-600 hover:underline">+91 98765 43210</a></li>
                <li><strong>Address:</strong> 123, Divine Plaza, Andheri East, Mumbai, Maharashtra - 400069</li>
              </ul>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}