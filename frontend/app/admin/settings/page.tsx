'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Save, Loader2, Store, Phone, Mail, MapPin, Percent, Truck } from 'lucide-react';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    storeName: 'Nava Paridhan',
    storeEmail: 'contact@navaparidhan.com',
    storePhone: '+91 8433767810',
    storeAddress: 'Mumbai, India',
    taxRate: '18',
    shippingCost: '500',
    freeShippingThreshold: '500'
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/settings');
        if (data) setSettings(data);
      } catch (err) {
        console.error("Failed to load settings");
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const token = localStorage.getItem('token');

    try {
      await axios.post('http://localhost:5000/api/settings', settings, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('✅ Settings saved to Database!');
    } catch (err) {
      alert('❌ Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">Loading Settings...</div>;

  return (
    <div className="min-h-screen bg-gray-950 p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black mb-2 flex items-center gap-2">
          <Store className="text-orange-500" /> Store Settings
        </h1>
        <p className="text-gray-400 mb-10">Manage your store information and business logic</p>

        <form onSubmit={handleSave} className="space-y-8">
          {/* STORE INFO */}
          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-xl">
            <h2 className="text-xl font-bold mb-6 border-b border-gray-800 pb-2">Public Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 flex items-center gap-2"><Store size={14}/> Store Name</label>
                <input type="text" className="w-full bg-gray-800 border-gray-700 rounded-xl p-3" value={settings.storeName} onChange={e => setSettings({...settings, storeName: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 flex items-center gap-2"><Mail size={14}/> Support Email</label>
                <input type="email" className="w-full bg-gray-800 border-gray-700 rounded-xl p-3" value={settings.storeEmail} onChange={e => setSettings({...settings, storeEmail: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 flex items-center gap-2"><Phone size={14}/> Store Phone</label>
                <input type="text" className="w-full bg-gray-800 border-gray-700 rounded-xl p-3" value={settings.storePhone} onChange={e => setSettings({...settings, storePhone: e.target.value})} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-bold text-gray-400 flex items-center gap-2"><MapPin size={14}/> Store Address</label>
                <textarea rows={2} className="w-full bg-gray-800 border-gray-700 rounded-xl p-3" value={settings.storeAddress} onChange={e => setSettings({...settings, storeAddress: e.target.value})} />
              </div>
            </div>
          </div>

          {/* BILLING INFO */}
          <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-xl">
            <h2 className="text-xl font-bold mb-6 border-b border-gray-800 pb-2">Billing & Shipping</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 flex items-center gap-2"><Percent size={14}/> Tax Rate (%)</label>
                <input type="number" className="w-full bg-gray-800 border-gray-700 rounded-xl p-3" value={settings.taxRate} onChange={e => setSettings({...settings, taxRate: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 flex items-center gap-2"><Truck size={14}/> Shipping Cost (₹)</label>
                <input type="number" className="w-full bg-gray-800 border-gray-700 rounded-xl p-3" value={settings.shippingCost} onChange={e => setSettings({...settings, shippingCost: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400">Free Shipping Limit (₹)</label>
                <input type="number" className="w-full bg-gray-800 border-gray-700 rounded-xl p-3" value={settings.freeShippingThreshold} onChange={e => setSettings({...settings, freeShippingThreshold: e.target.value})} />
              </div>
            </div>
          </div>

          <button disabled={saving} type="submit" className="w-full py-4 bg-orange-600 hover:bg-orange-700 rounded-2xl font-black text-xl flex items-center justify-center gap-2 transition shadow-lg shadow-orange-900/20">
            {saving ? <Loader2 className="animate-spin" /> : <Save />}
            {saving ? 'Updating...' : 'Save All Settings'}
          </button>
        </form>
      </div>
    </div>
  );
}