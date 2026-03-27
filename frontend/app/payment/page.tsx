'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { CreditCard, QrCode, Wallet, Loader2, CheckCircle, MapPin, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/authContext';
import { useCart } from '@/lib/store';

export default function PaymentPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { items, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);
  const [deliveryDetails, setDeliveryDetails] = useState({ name: '', email: '', phone: '', address: '', city: '', state: '', pincode: '' });

  useEffect(() => {
    if (!isAuthenticated) router.push('/login?redirect=/payment');
    if (user) setDeliveryDetails(d => ({ ...d, name: user.name, email: user.email, phone: user.phone || '' }));
  }, [isAuthenticated, user]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const finalTotal = total + (total > 1000 ? 0 : 50);

  const handleOrderSubmission = async () => {
    if (!deliveryDetails.address || !deliveryDetails.phone) return alert('❌ Fill delivery details');
    setProcessing(true);
    
    try {
      const orderPayload = {
        userId: user?.email,
        items: items,
        total: finalTotal,
        deliveryDetails: deliveryDetails,
        paymentMethod: paymentMethod === 'upi' ? 'UPI' : 'COD',
        orderStatus: 'pending',
        date: new Date().toISOString()
      };

      // ✅ POST directly to MongoDB
      await axios.post('http://localhost:5000/api/orders', orderPayload);
      
      clearCart();
      alert('✅ Order Placed Successfully!');
      router.push('/profile');
    } catch (error) {
      alert('❌ Failed to save order to database');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 className="text-xl font-black mb-4 flex items-center gap-2"><MapPin className="text-orange-600" /> Delivery</h2>
            <div className="space-y-3">
              <input type="text" placeholder="Address" className="w-full p-3 border rounded-lg" value={deliveryDetails.address} onChange={e => setDeliveryDetails({...deliveryDetails, address: e.target.value})} />
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="City" className="p-3 border rounded-lg" value={deliveryDetails.city} onChange={e => setDeliveryDetails({...deliveryDetails, city: e.target.value})} />
                <input type="text" placeholder="Pincode" className="p-3 border rounded-lg" value={deliveryDetails.pincode} onChange={e => setDeliveryDetails({...deliveryDetails, pincode: e.target.value})} />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 className="text-xl font-black mb-4">Payment Method</h2>
            <div className="space-y-3">
              <button onClick={() => setPaymentMethod('upi')} className={`w-full p-4 border-2 rounded-xl flex items-center justify-between ${paymentMethod === 'upi' ? 'border-orange-500 bg-orange-50' : ''}`}>
                <div className="flex items-center gap-3"><QrCode /> UPI QR Code</div>
                {paymentMethod === 'upi' && <CheckCircle className="text-orange-500" />}
              </button>
              <button onClick={() => setPaymentMethod('cod')} className={`w-full p-4 border-2 rounded-xl flex items-center justify-between ${paymentMethod === 'cod' ? 'border-orange-500 bg-orange-50' : ''}`}>
                <div className="flex items-center gap-3"><Wallet /> Cash on Delivery</div>
                {paymentMethod === 'cod' && <CheckCircle className="text-orange-500" />}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-orange-100 h-fit sticky top-10">
          <h2 className="text-2xl font-black mb-6">Order Summary</h2>
          <div className="flex justify-between text-lg mb-2"><span>Subtotal</span><span>₹{total}</span></div>
          <div className="flex justify-between text-lg mb-6 text-green-600 font-bold"><span>Shipping</span><span>{total > 1000 ? 'FREE' : '₹50'}</span></div>
          <div className="flex justify-between text-3xl font-black text-orange-600 border-t pt-4 mb-8"><span>Total</span><span>₹{finalTotal}</span></div>
          
          <button onClick={handleOrderSubmission} disabled={processing} className="w-full py-4 bg-orange-600 text-white rounded-2xl font-black text-xl hover:bg-orange-700 transition flex items-center justify-center gap-3 shadow-xl disabled:opacity-50">
            {processing ? <Loader2 className="animate-spin" /> : <CheckCircle />}
            {processing ? 'Processing...' : 'Confirm Order'}
          </button>
        </div>
      </div>
    </div>
  );
}