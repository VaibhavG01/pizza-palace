import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import useAuthStore from '../../store/authStore';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4 pt-10">
      <Helmet>
        <title>Admin Login | Pizza Palace</title>
      </Helmet>
      
      <div className="bg-dark-surface p-8 sm:p-12 rounded-2xl shadow-2xl max-w-md w-full border border-gray-800">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif text-white tracking-widest uppercase mb-2">
            <span className="text-primary text-4xl">P</span>izza <span className="text-secondary text-4xl">P</span>alace
          </h1>
          <p className="text-gray-400 font-medium">Administration Panel</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
              placeholder="admin@pizzapalace.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-bold mb-2">Password</label>
            <input 
              type="password" 
              required
              className="w-full bg-[#121212] border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition-colors"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-primary hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center"
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
            ) : (
              'Sign In'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
