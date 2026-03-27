'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams?.get('token');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setError('Missing token');
      return;
    }
    if (!password || !confirm) {
      setError('Enter both fields!');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    const res = await fetch('http://localhost:5000/api/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, password }),
    });
    const data = await res.json();
    if (data.success) {
      setSuccess(true);
      setError('');
      setTimeout(() => router.push('/login'), 2500); // Redirect to login after 2.5s
    } else {
      setError(data.error || 'Reset failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-bl from-orange-100 to-pink-100">
      <form className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm" onSubmit={handleSubmit}>
        <h1 className="text-2xl font-black text-orange-600 mb-4">Reset Password</h1>
        {!success ? (
          <>
            <label className="block text-sm font-semibold mb-2" htmlFor="password">New Password:</label>
            <input
              type="password"
              id="password"
              className="w-full border px-3 py-2 rounded-lg mb-4"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <label className="block text-sm font-semibold mb-2" htmlFor="confirm">Confirm New Password:</label>
            <input
              type="password"
              id="confirm"
              className="w-full border px-3 py-2 rounded-lg mb-4"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
              required
            />
            {error && <div className="text-red-600 mb-2">{error}</div>}
            <button
              type="submit"
              className="w-full py-2 bg-orange-600 text-white font-bold rounded-xl"
            >
              Reset Password
            </button>
          </>
        ) : (
          <div className="text-green-600 text-center font-semibold">
            Password reset successful! <br /> Redirecting to login...
          </div>
        )}
      </form>
    </div>
  );
}