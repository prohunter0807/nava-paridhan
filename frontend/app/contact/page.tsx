'use client';

import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, ShieldCheck, Globe, Send, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function ContactPage() {
  const [loading, setLoading] = useState(true);
  const [store, setStore] = useState({
    phone: '+91 8433767810',
    email: 'contact@navaparidhan.com',
    address: 'Mumbai, India'
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/settings');
        if (data) setStore({
          phone: data.storePhone || store.phone,
          email: data.storeEmail || store.email,
          address: data.storeAddress || store.address
        });
      } catch (err) { console.error("Contact fetch error"); }
      finally { setLoading(false); }
    };
    fetchSettings();
  }, []);

  const cleanPhone = store.phone.replace(/\s+/g, '');

  return (
    <div className="min-h-screen bg-white">
      {/* HEADER SECTION */}
      <section className="bg-gradient-to-br from-orange-600 to-red-700 py-20 text-center text-white">
        <h1 className="text-5xl font-black mb-4 tracking-tighter italic">Get In Touch</h1>
        <p className="max-w-2xl mx-auto opacity-90 text-lg">We are here to assist you with your spiritual needs. Reach out for order inquiries, artisan collaborations, or bulk requests.</p>
      </section>

      <div className="max-w-7xl mx-auto px-4 -mt-12 mb-20">
        <div className="grid md:grid-cols-3 gap-8">
          {/* CALL CARD */}
          <a href={`tel:${cleanPhone}`} className="bg-white p-10 rounded-3xl shadow-2xl border-2 border-orange-50 text-center hover:scale-105 transition group">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-600 group-hover:text-white transition-all">
              <Phone size={32} />
            </div>
            <h3 className="text-xl font-black text-gray-900">Call Support</h3>
            <p className="mt-2 text-orange-600 font-bold text-lg">{store.phone}</p>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">Tap to dial</p>
          </a>

          {/* EMAIL CARD */}
          <a href={`mailto:${store.email}`} className="bg-white p-10 rounded-3xl shadow-2xl border-2 border-orange-50 text-center hover:scale-105 transition group">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
              <Mail size={32} />
            </div>
            <h3 className="text-xl font-black text-gray-900">Email Us</h3>
            <p className="mt-2 text-blue-600 font-bold break-all">{store.email}</p>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">Response in 24h</p>
          </a>

          {/* MAP CARD */}
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`} target="_blank" className="bg-white p-10 rounded-3xl shadow-2xl border-2 border-orange-50 text-center hover:scale-105 transition group">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:text-white transition-all">
              <MapPin size={32} />
            </div>
            <h3 className="text-xl font-black text-gray-900">Visit Store</h3>
            <p className="mt-2 text-gray-700 font-medium">{store.address}</p>
            <p className="text-xs text-green-600 mt-1 uppercase tracking-widest font-bold">Open in Google Maps</p>
          </a>
        </div>

        {/* ADDITIONAL DETAILS SECTION */}
        <div className="mt-20 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-4 italic underline decoration-orange-500">Why Contact Us?</h2>
              <p className="text-gray-600 leading-relaxed">Nava Paridhan is more than a store; it's a community of devotees and artisans. We value every interaction and ensure your spiritual shopping experience is seamless.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <Clock className="text-orange-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900">Support Hours</h4>
                  <p className="text-sm text-gray-500">Mon - Sat: 9:00 AM - 8:00 PM IST</p>
                </div>
              </div>
              <div className="flex gap-4">
                <ShieldCheck className="text-orange-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900">Order Security</h4>
                  <p className="text-sm text-gray-500">Track and manage every purchase.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Globe className="text-orange-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900">Bulk Inquiries</h4>
                  <p className="text-sm text-gray-500">Special pricing for temples & events.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MessageSquare className="text-orange-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900">Artisan Portal</h4>
                  <p className="text-sm text-gray-500">Showcase your handcrafted works.</p>
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT FORM (STYLIZED) */}
          <div className="bg-orange-50 p-8 rounded-3xl border-2 border-orange-200 shadow-xl">
            <h3 className="text-2xl font-black text-gray-900 mb-6">Send a Quick Message</h3>
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition" />
              <textarea rows={4} placeholder="How can we help you?" className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition resize-none"></textarea>
              <button className="w-full py-4 bg-orange-600 text-white font-black rounded-xl hover:bg-orange-700 transition flex items-center justify-center gap-2">
                <Send size={20} /> SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}