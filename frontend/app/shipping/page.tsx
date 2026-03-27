'use client';

import Link from 'next/link';
import { ArrowLeft, Truck, Package, MapPin, Clock, Shield, CheckCircle } from 'lucide-react';

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        
        <Link href="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold mb-6">
          <ArrowLeft size={20} />
          Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 p-8 md:p-12">
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center">
              <Truck size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-gray-900">Shipping Policy</h1>
              <p className="text-gray-600 mt-1">Last updated: {new Date().toLocaleDateString('en-IN')}</p>
            </div>
          </div>

          <div className="prose prose-green max-w-none space-y-8">
            
            {/* SHIPPING LOCATIONS */}
            <section className="flex gap-4">
              <MapPin className="text-green-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">1. Shipping Locations</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  We currently ship to all locations within India. International shipping is not available at this time.
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>All major cities covered</li>
                  <li>Tier 2 and Tier 3 cities included</li>
                  <li>Remote locations may have extended delivery times</li>
                  <li>PIN code verification at checkout</li>
                </ul>
              </div>
            </section>

            {/* DELIVERY TIME */}
            <section className="flex gap-4">
              <Clock className="text-green-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">2. Delivery Timeline</h2>
                <div className="space-y-4">
                  <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                    <h3 className="font-bold text-gray-900 mb-2">🏙️ Metro Cities</h3>
                    <p className="text-gray-700">Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Kolkata, Pune</p>
                    <p className="font-bold text-green-600 mt-2">3-5 Business Days</p>
                  </div>

                  <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                    <h3 className="font-bold text-gray-900 mb-2">🏘️ Other Cities</h3>
                    <p className="text-gray-700">All other major and minor cities</p>
                    <p className="font-bold text-blue-600 mt-2">5-7 Business Days</p>
                  </div>

                  <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
                    <h3 className="font-bold text-gray-900 mb-2">🏞️ Remote Areas</h3>
                    <p className="text-gray-700">Hill stations, rural areas, remote locations</p>
                    <p className="font-bold text-orange-600 mt-2">7-10 Business Days</p>
                  </div>
                </div>
              </div>
            </section>

            {/* SHIPPING CHARGES */}
            <section className="flex gap-4">
              <Package className="text-green-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">3. Shipping Charges</h2>
                <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-2xl font-black text-green-600">FREE SHIPPING</p>
                      <p className="text-gray-700">On orders above ₹1,000</p>
                    </div>
                    <CheckCircle size={48} className="text-green-600" />
                  </div>
                  <div className="border-t-2 border-green-200 pt-4 mt-4">
                    <p className="text-gray-700"><strong>Orders below ₹1,000:</strong> Flat ₹50 shipping charge</p>
                  </div>
                </div>
              </div>
            </section>

            {/* ORDER PROCESSING */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">4. Order Processing</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Orders are processed within 24-48 hours of confirmation</li>
                <li>Orders placed on weekends/holidays processed on next working day</li>
                <li>You will receive tracking details via email and SMS</li>
                <li>Order confirmation sent immediately after purchase</li>
              </ul>
            </section>

            {/* TRACKING */}
            <section className="flex gap-4">
              <Shield className="text-green-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">5. Order Tracking</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Once your order is shipped, you will receive:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Tracking number via email and SMS</li>
                  <li>Real-time tracking link</li>
                  <li>Estimated delivery date</li>
                  <li>Delivery status updates</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-3">
                  You can track your order anytime by visiting the &quot;My Orders&quot; section after logging in.
                </p>
              </div>
            </section>

            {/* DELIVERY PARTNERS */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">6. Delivery Partners</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                We work with trusted logistics partners including:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Delhivery</li>
                <li>BlueDart</li>
                <li>DTDC</li>
                <li>India Post</li>
              </ul>
            </section>

            {/* PACKAGING */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">7. Packaging</h2>
              <p className="text-gray-700 leading-relaxed">
                All products are carefully packaged to ensure they reach you in perfect condition. We use quality packaging materials and tamper-proof seals for your safety and satisfaction.
              </p>
            </section>

            {/* FAILED DELIVERY */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-4">8. Failed Delivery Attempts</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                If delivery fails due to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Incorrect/incomplete address</li>
                <li>Customer unavailable</li>
                <li>Refused delivery</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-3">
                We will attempt delivery 3 times. After that, the order will be returned to our warehouse and you will need to contact customer support.
              </p>
            </section>

            {/* CONTACT */}
            <section className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
              <h2 className="text-2xl font-black text-gray-900 mb-4">9. Shipping Support</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                For shipping-related queries, contact us:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:shipping@navaparidhan.com" className="text-green-600 hover:underline">
                    shipping@navaparidhan.com
                  </a>
                </li>
                <li>
                  <strong>Phone:</strong>{' '}
                  <a href="tel:+919876543210" className="text-green-600 hover:underline">
                    +91 98765 43210
                  </a>
                </li>
                <li>
                  <strong>Address:</strong> 123, Divine Plaza, Andheri East, Mumbai, Maharashtra - 400069
                </li>
              </ul>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}