'use client';

import { useState, useRef } from 'react';
import { Camera, CheckCircle, XCircle, Loader2 } from 'lucide-react';

export default function BarcodeScannerPage() {
  const [manualBarcode, setManualBarcode] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [scanHistory, setScanHistory] = useState<any[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleScan = async (barcodeData: string) => {
    if (!barcodeData || loading) return;

    setLoading(true);
    setError('');

    try {
      audioRef.current?.play();

      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          barcodeData,
          scannedBy: 'Warehouse Staff',
          location: 'Bangalore Warehouse',
          deviceId: navigator.userAgent,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResult(data);
        setScanHistory(prev => [{ ...data, timestamp: new Date() }, ...prev.slice(0, 9)]);
      } else {
        setError(data.error || 'Scan failed');
      }
    } catch (err: any) {
      setError(err.message || 'Network error');
    } finally {
      setLoading(false);
      setTimeout(() => setResult(null), 5000);
    }
  };

  const handleManualScan = () => {
    if (manualBarcode) {
      handleScan(manualBarcode);
      setManualBarcode('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black mb-2">📦 Order Scanner</h1>
          <p className="text-gray-400">Scan barcode to update order status</p>
        </div>

        {/* MANUAL INPUT */}
        <div className="bg-gray-800 rounded-2xl p-6 mb-6">
          <h3 className="font-bold mb-4">Enter Order Barcode</h3>
          <div className="flex gap-4">
            <input
              type="text"
              value={manualBarcode}
              onChange={(e) => setManualBarcode(e.target.value)}
              placeholder="NVPRD-ORD-001-1234567890"
              className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-orange-500 text-white"
              onKeyPress={(e) => e.key === 'Enter' && handleManualScan()}
              autoFocus
            />
            <button
              onClick={handleManualScan}
              disabled={!manualBarcode || loading}
              className="px-6 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Scan
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            💡 Tip: Use a USB barcode scanner for faster scanning
          </p>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="bg-blue-900 border-2 border-blue-600 rounded-2xl p-6 mb-6 flex items-center gap-4">
            <Loader2 size={32} className="animate-spin" />
            <div>
              <p className="font-bold text-lg">Processing scan...</p>
              <p className="text-blue-300">Updating order status</p>
            </div>
          </div>
        )}

        {/* SUCCESS RESULT */}
        {result && !error && (
          <div className="bg-green-900 border-2 border-green-600 rounded-2xl p-6 mb-6 animate-pulse">
            <div className="flex items-center gap-4 mb-4">
              <CheckCircle size={48} className="text-green-400" />
              <div>
                <p className="font-black text-2xl">Success!</p>
                <p className="text-green-300">{result.message}</p>
              </div>
            </div>
            <div className="bg-green-950 rounded-lg p-4">
              <p className="text-sm text-green-400">Order ID: <span className="font-bold">{result.orderId}</span></p>
              <p className="text-sm text-green-400">Previous: <span className="font-bold">{result.previousStatus}</span></p>
              <p className="text-sm text-green-400">New Status: <span className="font-bold text-green-200 text-lg">{result.newStatus}</span></p>
              {result.shippingLabel && (
                <a
                  href={result.shippingLabel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-bold text-sm"
                >
                  📄 Download Shipping Label
                </a>
              )}
            </div>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="bg-red-900 border-2 border-red-600 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-4">
              <XCircle size={48} className="text-red-400" />
              <div>
                <p className="font-black text-2xl">Error</p>
                <p className="text-red-300">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* QUICK ACTIONS */}
        <div className="bg-gray-800 rounded-2xl p-6 mb-6">
          <h3 className="font-bold mb-4">Quick Test</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setManualBarcode('NVPRD-ORD-001-1234567890')}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
            >
              Test Order 1
            </button>
            <button
              onClick={() => setManualBarcode('NVPRD-ORD-002-9876543210')}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
            >
              Test Order 2
            </button>
          </div>
        </div>

        {/* SCAN HISTORY */}
        <div className="bg-gray-800 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-4">Recent Scans</h3>
          <div className="space-y-3">
            {scanHistory.map((scan, idx) => (
              <div key={idx} className="bg-gray-700 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold">{scan.orderId}</span>
                  <span className="text-xs text-gray-400">
                    {new Date(scan.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <div className="text-sm text-gray-400">
                  {scan.previousStatus} → <span className="text-green-400 font-bold">{scan.newStatus}</span>
                </div>
              </div>
            ))}
            {scanHistory.length === 0 && (
              <p className="text-center text-gray-500 py-8">No scans yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Success sound */}
      <audio ref={audioRef}>
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBi2S2fPJfC0FKX/M8eCOPwoPV67o7a1aFQlAm+DyvGglBjGU2/PIeywGKoHN8N6LPAoPUqvk8K9gGQc6ltv0xnkqBSp+zPDdi0APE1+y5/CrXRULS6Dh87x0IwY0lNnzx3UqBSh4yO/eizwMElSs5O6tXBULS6Df9Lh1IgYul9jxyXwqBCh5ye7cjjwMEliq4u6tWxQKSpvd8bh0IwUslNnxx3UpBih1x+3cjz0LElWs5u6tWRQKSpzd8bd0IgYsldryx3UqBih2xezcjz0LE1es5u6rWRQLSpvd8rh0IgYsltry
" type="audio/wav" />
      </audio>
    </div>
  );
}