'use client';

import { useState } from 'react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: Integrate with your backend endpoint to send reset link!
    setSent(true);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-bl from-orange-100 to-pink-100">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
        <h1 className="text-2xl font-black text-orange-600 mb-4">Forgot Password</h1>
        {!sent ? (
          <>
            <label className="block text-sm font-semibold mb-2" htmlFor="email">Email:</label>
            <input
              id="email"
              type="email"
              className="w-full border px-3 py-2 rounded-lg mb-4"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="w-full py-2 bg-orange-600 text-white font-bold rounded-xl"
            >
              Send Reset Link
            </button>
          </>
        ) : (
          <div className="text-green-600 text-center font-semibold">
            If your email is in our system,<br />
            a reset link has been sent!
          </div>
        )}
      </form>
    </div>
  );
}