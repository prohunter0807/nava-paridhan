'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { 
  ArrowLeft, Package, Search, Filter, Eye, X, CheckCircle, 
  Clock, Truck, MapPin, Trash2, Loader2 
} from 'lucide-react';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [filteredOrders, setFilteredOrders] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/orders');
      setOrders(data);
      setFilteredOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = orders;
    if (searchQuery) {
      filtered = filtered.filter(o => 
        o._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.deliveryDetails?.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (statusFilter !== 'all') {
      filtered = filtered.filter(o => o.orderStatus === statusFilter);
    }
    setFilteredOrders(filtered);
  }, [searchQuery, statusFilter, orders]);

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}`, { orderStatus: newStatus });
      alert(`✅ Order updated to ${newStatus}`);
      fetchOrders();
      setShowModal(false);
    } catch (error) {
      alert('❌ Failed to update order status');
    }
  };

  const getStatusColor = (status: string) => {
    const colors: any = { pending: 'bg-yellow-100 text-yellow-800', confirmed: 'bg-blue-100 text-blue-800', delivered: 'bg-green-100 text-green-800', cancelled: 'bg-red-100 text-red-800' };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><Loader2 className="animate-spin text-orange-600" size={48} /></div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-black text-gray-900">Order Management</h1>
          <div className="flex gap-4">
            <input type="text" placeholder="Search orders..." className="px-4 py-2 border rounded-lg" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <select className="px-4 py-2 border rounded-lg" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase">Order ID</th>
                <th className="px-6 py-4 text-xs font-bold uppercase">Customer</th>
                <th className="px-6 py-4 text-xs font-bold uppercase">Total</th>
                <th className="px-6 py-4 text-xs font-bold uppercase">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredOrders.map(order => (
                <tr key={order._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-xs">{order._id}</td>
                  <td className="px-6 py-4 font-bold">{order.deliveryDetails?.name}</td>
                  <td className="px-6 py-4 font-black text-orange-600">₹{order.total}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus?.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => { setSelectedOrder(order); setShowModal(true); }} className="text-orange-600"><Eye size={20} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4"><X size={24} /></button>
            <h2 className="text-2xl font-black mb-6">Order Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
                <div><p className="text-xs text-gray-500 uppercase">Email</p><p className="font-bold">{selectedOrder.userId}</p></div>
                <div><p className="text-xs text-gray-500 uppercase">Method</p><p className="font-bold">{selectedOrder.paymentMethod}</p></div>
              </div>
              <h3 className="font-bold border-b pb-2">Items</h3>
              {selectedOrder.items.map((item: any, i: number) => (
                <div key={i} className="flex justify-between items-center bg-white border p-3 rounded">
                  <div className="flex items-center gap-3">
                    <img src={item.images?.[0]?.url || item.image} className="w-10 h-10 object-cover rounded" />
                    <p className="font-bold text-sm">{item.name} (x{item.quantity})</p>
                  </div>
                  <p className="font-black">₹{item.price * item.quantity}</p>
                </div>
              ))}
              <div className="flex gap-2 pt-4">
                <button onClick={() => updateOrderStatus(selectedOrder._id, 'confirmed')} className="flex-1 bg-blue-600 text-white py-2 rounded font-bold">Confirm</button>
                <button onClick={() => updateOrderStatus(selectedOrder._id, 'delivered')} className="flex-1 bg-green-600 text-white py-2 rounded font-bold">Deliver</button>
                <button onClick={() => updateOrderStatus(selectedOrder._id, 'cancelled')} className="flex-1 bg-red-600 text-white py-2 rounded font-bold">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}