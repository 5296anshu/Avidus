import { useState } from 'react';
import apiClient from '../apiClient';
import { useNavigate } from 'react-router-dom';

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('User');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post('/api/auth/register', { name, email, password, role });
      setSuccess('Registration successful. Please log in.');
      setError('');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      setSuccess('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-semibold text-slate-900 mb-4">Create account</h1>
        <p className="text-sm text-slate-500 mb-6">Sign up as Admin or User to access the Avidus dashboard.</p>
        {error && <div className="text-sm text-red-600 mb-4">{error}</div>}
        {success && <div className="text-sm text-emerald-600 mb-4">{success}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-slate-700">Full name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:border-slate-500"
              required
            />
          </label>
          <label className="block">
            <span className="text-slate-700">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:border-slate-500"
              required
            />
          </label>
          <label className="block">
            <span className="text-slate-700">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:border-slate-500"
              required
            />
          </label>
          <label className="block">
            <span className="text-slate-700">Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 focus:outline-none focus:border-slate-500"
            >
              <option value="User">User</option>
              <option value="Admin">Admin</option>
            </select>
          </label>
          <button className="w-full rounded-2xl bg-slate-900 text-white py-3 text-base font-semibold hover:bg-slate-700 transition">
            Sign up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
