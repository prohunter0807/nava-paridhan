'use client';

import Link from 'next/link';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

export default function MyOrdersPage() {
  // Mock orders data - replace with real data later
  const orders = [
    {
      id: '1',
      orderNumber: 'ORD-2024-001',
      date: '2024-01-10',
      total: 2050,
      status: 'Delivered',
      items: 1,
    },
    {
      id: '2',
      orderNumber: 'ORD-2024-002',
      date: '2024-01-11',
      total: 5106,
      status: 'Processing',
      items: 3,
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'Processing':
        return <Clock className="w-6 h-6 text-orange-600" />;
      case 'Shipped':
        return <Truck className="w-6 h-6 text-blue-600" />;
      default:
        return <Package className="w-6 h-6 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Processing':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Shipped':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-black bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-8">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center border-2 border-orange-200">
            <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">No Orders Yet</h2>
            <p className="text-gray-600 text-lg mb-8">Start shopping to see your orders here!</p>
            <Link
              href="/products"
              className="inline-block bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 border-2 border-orange-100"
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2">{order.orderNumber}</h3>
                    <p className="text-gray-600">Placed on {new Date(order.date).toLocaleDateString('en-IN')}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusIcon(order.status)}
                    <span className={`px-6 py-3 rounded-xl font-bold text-lg border-2 ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 pt-6 border-t-2 border-gray-100">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                    <p className="text-3xl font-black text-orange-600">₹{order.total.toLocaleString('en-IN')}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Items</p>
                    <p className="text-3xl font-black text-gray-900">{order.items}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/orders/${order.id}`}
                      className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-xl font-bold text-center hover:shadow-lg transition-all"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
