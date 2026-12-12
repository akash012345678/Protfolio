import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login, getCurrentUser } from '../services/authService';
import { ShieldCheck, ArrowLeft, Lock, User, AlertCircle, Sparkles } from 'lucide-react';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const navigate = useNavigate();

  // Redirect to Dashboard if already logged in
  useEffect(() => {
    if (getCurrentUser()) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setErrorMessage('Please complete all authentication fields.');
      return;
    }

    setErrorMessage('');
    setLoading(true);

    try {
      await login(username, password);
      navigate('/admin');
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || 
        'Invalid administration credentials. Please verify backend state.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8 bg-[#050505] text-[#F5F5F5] transition-colors duration-300">
      
      {/* Golden Ambient Blur in Background */}
      <div className="glow-orb orb-gold-1" />

      {/* Back button */}
      <Link
        to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-xs font-semibold text-[#B5B0A5] hover:text-[#D4AF37] transition-colors py-2 px-3 rounded-lg bg-[#151515] border border-[#66501F]/60"
      >
        <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
        <span>Return to Portfolio</span>
      </Link>

      <div className="w-full max-w-md relative z-10">
        <div className="glassmorphism p-8 sm:p-10 rounded-2xl shadow-2xl border border-[#66501F]/70 text-center space-y-6">
          
          {/* Header */}
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-[#101010] border border-[#66501F] flex items-center justify-center mb-3 shadow-[0_0_20px_rgba(212,175,55,0.25)]">
              <Lock className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-wide bg-gradient-to-r from-[#FFF4D0] via-[#D4AF37] to-[#AA7C11] bg-clip-text text-transparent">
              Administrative Portal
            </h2>
            <p className="text-xs text-[#B5B0A5] mt-1 font-sans">
              Verify security credentials to access the portfolio console.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            {/* Username */}
            <div className="space-y-1.5">
              <label htmlFor="username" className="text-[11px] font-mono font-bold text-[#B5B0A5] uppercase tracking-wider">
                Admin Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm bg-[#0d0d0d] text-[#F5F5F5] border-[#66501F]/60 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all"
                  placeholder="admin"
                  required
                />
                <User className="w-4 h-4 text-[#8C6E1B] absolute left-3.5 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-[11px] font-mono font-bold text-[#B5B0A5] uppercase tracking-wider">
                Security Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm bg-[#0d0d0d] text-[#F5F5F5] border-[#66501F]/60 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all"
                  placeholder="••••••••"
                  required
                />
                <Lock className="w-4 h-4 text-[#8C6E1B] absolute left-3.5 top-1/2 transform -translate-y-1/2" />
              </div>
            </div>

            {/* Default credentials note */}
            <div className="p-3 bg-[#101010] border border-[#66501F]/50 rounded-xl text-[11px] text-[#F2D58A] leading-normal font-mono">
              <strong className="text-[#FFD76A]">Quick Tip:</strong> Use the seeded credentials <code>admin</code> and <code>admin123</code> to access your dashboard.
            </div>

            {/* Error alerts */}
            {errorMessage && (
              <div className="flex items-center gap-2 p-3 bg-[#151515] text-red-400 border border-red-800 rounded-xl text-xs font-medium">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-gold-primary flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-xs uppercase tracking-widest font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <ShieldCheck className="w-4.5 h-4.5 text-[#050505]" />
              <span>{loading ? 'Authenticating...' : 'Sign In Securely'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
