import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signin } from '../lib/auth';

export default function Signin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await signin({ email, password });
      if (res.token) {
        localStorage.setItem('authToken', res.token);
        navigate('/'); // Go to root after signin
      } else {
        setError(res.message || 'Sign in failed');
      }
    } catch (err) {
      setError('Sign in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold mb-4 text-center">Sign In</h2>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="border p-2 rounded w-full" type="email" required />
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" className="border p-2 rounded w-full" required />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded w-full font-semibold" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
        {error && <div className="text-red-500 text-center">{error}</div>}
        <div className="text-center text-sm mt-2">
          Don't have an account? <span className="text-blue-600 cursor-pointer" onClick={() => navigate('/signup')}>Sign Up</span>
        </div>
      </form>
    </div>
  );
}
