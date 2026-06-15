import { useContext, useState } from 'react';
import apiClient from '../apiClient';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await apiClient.post('/api/auth/login', { email, password });
      const { token, user } = response.data;
      localStorage.setItem('avidusToken', token);
      localStorage.setItem('avidusUser', JSON.stringify(user));
      setUser(user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-semibold text-slate-900 mb-4">Avidus Login</h1>
        <p className="text-sm text-slate-500 mb-6">Role-based access for admin and user workflows.</p>
        {error && <div className="text-sm text-red-600 mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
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
          <button className="w-full rounded-2xl bg-slate-900 text-white py-3 text-base font-semibold hover:bg-slate-700 transition">
            Sign in
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-slate-500">
          Don't have an account?{' '}
          <button type="button" onClick={() => navigate('/signup')} className="font-semibold text-slate-900 hover:underline">
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
