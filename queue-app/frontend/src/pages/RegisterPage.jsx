import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Email might be in use.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex bg-[#030712] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="ambient-glow -top-40 -left-40"></div>
      <div className="ambient-glow -bottom-40 -right-40"></div>

      {/* Left Column: Showcase */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/20 relative overflow-hidden border-r border-slate-900/60 z-10">
        <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-violet-600/10 blur-[120px] pointer-events-none" />
        
        {/* Brand Header */}
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-500/10 rounded-none border border-indigo-500/20">
            <svg className="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12h20M16 5l6 7-6 7" />
              <circle cx="5" cy="12" r="3" fill="currentColor" />
            </svg>
          </div>
          <span className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-indigo-100 to-violet-200">
            Rugas Technologies
          </span>
        </div>

        {/* Value Proposition */}
        <div className="my-auto max-w-md space-y-6">
          <h2 className="text-4xl font-extrabold leading-tight text-white">
            Register Manager <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-violet-300">
              Credentials
            </span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Create an administrator node to orchestrate and analyze wait lines. Instant synchronization keeps checkout desks aligned.
          </p>

          <div className="space-y-4 pt-4 border-t border-slate-900">
            <div className="flex items-start gap-3">
              <div className="mt-1 w-5 h-5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center rounded-none text-xs font-bold">✓</div>
              <div>
                <h4 className="text-sm font-semibold text-slate-200">Isolated Organization Profiles</h4>
                <p className="text-xs text-slate-500">Security-scoped endpoints prevent cross-profile leakage.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1 w-5 h-5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center rounded-none text-xs font-bold">✓</div>
              <div>
                <h4 className="text-sm font-semibold text-slate-200">Adaptive UI Rendering</h4>
                <p className="text-xs text-slate-500">Optimized for wide monitor dashboards and handheld serve terminals.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1 w-5 h-5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center rounded-none text-xs font-bold">✓</div>
              <div>
                <h4 className="text-sm font-semibold text-slate-200">Production Ready Logging</h4>
                <p className="text-xs text-slate-500">Fully structured Express service routing and Mongoose schema integrity.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-xs text-slate-600 font-medium">
          Rugas Technologies Workspace &copy; {new Date().getFullYear()}.
        </div>
      </div>

      {/* Right Column: Register Card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 z-10">
        <div className="w-full max-w-md glass-card p-8 border-slate-800/80 bg-slate-900/30 rounded-none">
          {/* Brand header for mobile */}
          <div className="flex lg:hidden items-center justify-center gap-2 mb-8">
            <div className="p-2 bg-indigo-500/10 rounded-none border border-indigo-500/20">
              <svg className="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M2 12h20M16 5l6 7-6 7" />
                <circle cx="5" cy="12" r="3" fill="currentColor" />
              </svg>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-violet-200">
              Rugas Technologies
            </span>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white tracking-tight">Create Account</h1>
            <p className="text-slate-400 text-sm mt-1">Register as a queue manager to start creating flows.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 rounded-none p-3">
                <p className="text-rose-400 text-sm font-medium">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Manager Name"
                className="w-full glass-input rounded-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@organization.com"
                className="w-full glass-input rounded-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full glass-input rounded-none"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-none font-semibold shadow-lg hover:shadow-indigo-500/20 active:scale-[0.98] transition-all disabled:opacity-50 text-sm"
            >
              {loading ? "Registering account..." : "Register Credentials"}
            </button>

            <p className="text-sm text-center text-slate-400 mt-4">
              Already registered?{" "}
              <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
