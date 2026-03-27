'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Package, Truck, Clock, ArrowLeft, ShoppingBag, Download, MapPin } from 'lucide-react';
import { useAuth } from '@/lib/authContext';
import { useCart } from '@/lib/store';
import { downloadInvoice } from '@/lib/invoiceGenerator';

export default function OrdersPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { items, clearCart } = useCart();
  const [mounted, setMounted] = useState(false);
  
  const paymentStatus = searchParams.get('payment');
  const paymentId = searchParams.get('id');

  useEffect(() => {
    setMounted(true);
    
    if (paymentStatus === 'success' || paymentStatus === 'cod') {
      setTimeout(() => {
        clearCart();
      }, 2000);
    }
  }, [paymentStatus, clearCart]);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      alert('⚠️ Please login to view orders');
      router.push('/login?redirect=/orders');
    }
  }, [mounted, isAuthenticated, router]);

  const orderTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const orders = [
    {
      id: paymentId || 'order_test_' + Date.now(),
      date: new Date().toLocaleDateString('en-IN', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      total: orderTotal || 3999,
      status: paymentStatus === 'success' ? 'Processing' : paymentStatus === 'cod' ? 'Confirmed' : 'Pending',
      paymentMethod: paymentStatus === 'cod' ? 'Cash on Delivery' : 'Online Payment',
      paymentStatus: paymentStatus === 'success' ? 'Paid' : paymentStatus === 'cod' ? 'Pending' : 'Failed',
      items: items.length > 0 ? items : [
        {
          name: 'Royal Maroon Cotton Kurta',
          price: 1899,
          quantity: 1,
          image: 'https://via.placeholder.com/100x100/8B0000/FFFFFF?text=Kurta',
        },
        {
          name: 'Traditional Silk Saree',
          price: 2100,
          quantity: 1,
          image: 'https://via.placeholder.com/100x100/FF1493/FFFFFF?text=Saree',
        },
      ],
      deliveryAddress: {
        name: user?.name || 'Customer Name',
        line1: '123, MG Road',
        line2: 'Near City Mall',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        phone: user?.phone || '+91 98765 43210',
      },
    },
  ];

  const handleTrackOrder = (orderId: string) => {
    alert(`🚚 Tracking Order: ${orderId}\n\nYour order is being processed.\nExpected delivery: 3-5 business days.\n\nTracking details will be sent to your email.`);
  };

  const handleDownloadInvoice = (order: any) => {
    const invoiceData = {
      orderId: order.id,
      orderDate: new Date().toISOString(),
      customerName: user?.name || order.deliveryAddress.name,
      customerEmail: user?.email || 'customer@example.com',
      customerPhone: user?.phone || order.deliveryAddress.phone,
      address: {
        line1: order.deliveryAddress.line1,
        line2: order.deliveryAddress.line2,
        city: order.deliveryAddress.city,
        state: order.deliveryAddress.state,
        pincode: order.deliveryAddress.pincode,
      },
      items: order.items.map((item: any) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      subtotal: order.total,
      shipping: 0,
      tax: 0,
      total: order.total,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus.toLowerCase(),
    };

    downloadInvoice(invoiceData);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 border-t-orange-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please Login</h2>
          <Link href="/login?redirect=/orders" className="px-6 py-3 bg-orange-600 text-white rounded-lg">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        
        {paymentStatus === 'success' && (
          <div className="mb-8 bg-green-50 border-2 border-green-500 rounded-2xl p-6 shadow-lg animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle size={32} className="text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-black text-green-900 mb-1">Payment Successful! 🎉</h2>
                <p className="text-green-700">Your order has been placed successfully.</p>
                {paymentId && (
                  <p className="text-sm text-green-600 mt-1">Payment ID: {paymentId}</p>
                )}
              </div>
            </div>
          </div>
        )}

        {paymentStatus === 'cod' && (
          <div className="mb-8 bg-blue-50 border-2 border-blue-500 rounded-2xl p-6 shadow-lg animate-fade-in">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Package size={32} className="text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-black text-blue-900 mb-1">Order Placed! 📦</h2>
                <p className="text-blue-700">You will pay ₹{orders[0].total.toLocaleString('en-IN')} on delivery.</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-orange-900 mb-2 font-divine">My Orders</h1>
            <p className="text-gray-600">Track and manage your orders</p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-bold hover:from-orange-700 hover:to-red-700 transition shadow-lg"
          >
            <ShoppingBag size={20} />
            Continue Shopping
          </Link>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-lg border-2 border-orange-200 overflow-hidden">
              
              <div className="bg-gradient-to-r from-orange-100 to-amber-100 p-6 border-b-2 border-orange-200">
                <div className="grid md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Order ID</p>
                    <p className="font-bold text-orange-900 text-sm break-all">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Order Date</p>
                    <p className="font-bold text-orange-900">{order.date}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Total Amount</p>
                    <p className="font-bold text-orange-900 text-xl">₹{order.total.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Status</p>
                    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold ${
                      order.status === 'Processing' || order.status === 'Confirmed'
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      <Clock size={14} />
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Package size={20} className="text-orange-600" />
                  Order Items
                </h3>
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-orange-50 rounded-lg">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-bold text-orange-900">{item.name}</h4>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                        <p className="text-lg font-bold text-orange-600 mt-1">
                          ₹{item.price.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-gray-50 border-t-2 border-orange-100">
                <div className="grid md:grid-cols-2 gap-6">
                  
                  <div>
                    <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                      <MapPin size={20} className="text-orange-600" />
                      Delivery Address
                    </h3>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p className="font-bold">{order.deliveryAddress.name}</p>
                      <p>{order.deliveryAddress.line1}</p>
                      <p>{order.deliveryAddress.line2}</p>
                      <p>{order.deliveryAddress.city}, {order.deliveryAddress.state}</p>
                      <p>Pincode: {order.deliveryAddress.pincode}</p>
                      <p>Phone: {order.deliveryAddress.phone}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-lg mb-3">Payment Information</h3>
                    <div className="text-sm text-gray-700 space-y-2">
                      <div className="flex justify-between">
                        <span>Payment Method:</span>
                        <span className="font-bold">{order.paymentMethod}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Payment Status:</span>
                        <span className={`font-bold ${
                          order.paymentStatus === 'Paid' ? 'text-green-600' : 
                          order.paymentStatus === 'Pending' ? 'text-yellow-600' : 
                          'text-red-600'
                        }`}>
                          {order.paymentStatus}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>₹{order.total.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping:</span>
                        <span className="text-green-600 font-bold">FREE</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold text-orange-900 pt-2 border-t">
                        <span>Total:</span>
                        <span>₹{order.total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t-2 border-orange-100 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => handleTrackOrder(order.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700 transition"
                >
                  <Truck size={20} />
                  Track Order
                </button>
                <button
                  onClick={() => handleDownloadInvoice(order)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-white text-orange-600 border-2 border-orange-600 rounded-lg font-bold hover:bg-orange-50 transition"
                >
                  <Download size={20} />
                  Download Invoice PDF
                </button>
              </div>
            </div>
          ))}
        </div>

        {orders.length === 0 && !paymentStatus && (
          <div className="text-center py-20">
            <Package size={80} className="text-orange-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-600 mb-6">Start shopping to see your orders here!</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg font-bold hover:from-orange-700 hover:to-red-700 transition"
            >
              <ShoppingBag size={20} />
              Shop Now
            </Link>
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}