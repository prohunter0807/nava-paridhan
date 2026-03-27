'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Mail, Phone, Lock, ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react';
import { useAuth } from '@/lib/authContext';

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) return setError('Passwords do not match');
    
    setError('');
    setLoading(true);

    try {
      // ✅ We pass the data to our authContext signup function
      const result = await signup(formData.name, formData.email, formData.password, formData.phone);
      
      // ✅ result should now return the actual error message from the backend if it fails
      if (result.success) {
        alert('✨ Account created successfully! Welcome to Nava Paridhan.');
        router.push('/');
      } else {
        // ✅ This shows the REAL error (e.g., "Database connection timeout")
        setError(result.error || 'Signup failed. Please try again.');
      }
    } catch (err: any) {
      setError('Registration failed. Check if your backend terminal shows "MongoDB Connected".');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-red-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <Link href="/login" className="inline-flex items-center gap-2 text-orange-600 font-semibold mb-8 hover:translate-x-1 transition-transform">
          <ArrowLeft size={20} /> Back to Login
        </Link>

        <div className="bg-white rounded-[2.5rem] shadow-2xl border-2 border-orange-100 p-8 md:p-10 relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-100 rounded-full blur-3xl opacity-50" />
          
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-500 text-sm font-medium">Join the <span className="text-orange-600">Nava Paridhan</span> family</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl text-xs font-bold text-red-700 animate-shake">
              <span className="mr-2">⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  required 
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-orange-500 focus:bg-white transition-all" 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  required 
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-orange-500 focus:bg-white transition-all" 
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})} 
                />
              </div>

              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-orange-500 focus:bg-white transition-all" 
                  value={formData.phone} 
                  onChange={e => setFormData({...formData, phone: e.target.value})} 
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" 
                  placeholder="Password" 
                  required 
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-orange-500 focus:bg-white transition-all" 
                  value={formData.password} 
                  onChange={e => setFormData({...formData, password: e.target.value})} 
                />
              </div>

              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" 
                  placeholder="Confirm Password" 
                  required 
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-orange-500 focus:bg-white transition-all" 
                  value={formData.confirmPassword} 
                  onChange={e => setFormData({...formData, confirmPassword: e.target.value})} 
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black text-sm hover:bg-orange-600 transition-all shadow-xl hover:shadow-orange-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : 'REGISTER ACCOUNT'}
            </button>
          </form>

          <p className="mt-8 text-center text-xs font-bold text-gray-400 uppercase tracking-widest">
            Already have an account? <Link href="/login" className="text-orange-600 hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}