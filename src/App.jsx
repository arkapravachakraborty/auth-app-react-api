import React, { useState } from 'react';

const App = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'USER',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch('https://api.freeapi.app/api/v1/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const res = await response.json();

      if (res.success) {
        setSuccess(true);
        setFormData({ username: '', email: '', password: '', role: 'USER' });
      } else {
        throw new Error(res.message || "Something went wrong");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf7] flex items-center justify-center p-6 font-serif">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100 p-10">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-3xl mb-2">🌿</div>
          <h1 className="text-3xl font-bold text-stone-800 tracking-tight">Create Account</h1>
          <p className="text-stone-400 text-xs mt-2 uppercase tracking-[0.2em] font-sans">Join our community</p>
        </div>

        {/* Feedback Messages */}
        {error && (
          <div className="mb-6 p-4 bg-orange-50 border border-orange-100 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <span className="text-orange-400 text-lg">⚠️</span>
            <p className="text-orange-800 text-sm italic">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-100 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <span className="text-green-500 text-lg">✨</span>
            <p className="text-green-800 text-sm italic">Registration successful! Welcome aboard.</p>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-stone-400 ml-2 font-sans font-bold">Username</label>
            <input
              type="text"
              required
              className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all font-sans text-stone-700"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest text-stone-400 ml-2 font-sans font-bold">Email Address</label>
            <input
              type="email"
              required
              className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all font-sans text-stone-700"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="space-y-1 pb-2">
            <label className="text-[10px] uppercase tracking-widest text-stone-400 ml-2 font-sans font-bold">Password</label>
            <input
              type="password"
              required
              className="w-full px-5 py-3 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all font-sans text-stone-700"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-stone-800 hover:bg-stone-700 text-stone-50 rounded-2xl font-sans font-semibold transition-all active:scale-[0.98] shadow-lg shadow-stone-200 disabled:opacity-50"
          >
            {loading ? "Registering..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-8 text-center text-[10px] text-stone-300 uppercase tracking-[0.3em] font-sans">
          Secure & Private • Est. 2026
        </p>
      </div>
    </div>
  );
};

export default App;