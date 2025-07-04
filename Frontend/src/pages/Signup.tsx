import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../lib/auth';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await signup({ email, password, name });
      if (res.token) {
        localStorage.setItem('authToken', res.token);
        navigate(-1); // Go back
      } else {
        setError(res.message || 'Signup failed');
      }
    } catch (err) {
      setError('Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="border p-2 rounded w-full" required />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="border p-2 rounded w-full" type="email" required />
        <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" className="border p-2 rounded w-full" required />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded w-full font-semibold" disabled={loading}>{loading ? 'Signing up...' : 'Sign Up'}</button>
        {error && <div className="text-red-500 text-center">{error}</div>}
        <div className="text-center text-sm mt-2">
          Already have an account? <span className="text-blue-600 cursor-pointer" onClick={() => navigate('/signin')}>Sign In</span>
        </div>
      </form>
    </div>
  );
}
