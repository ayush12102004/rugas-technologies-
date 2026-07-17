import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { user, logout, updateProfile } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleUpdateProfile(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await updateProfile(name, email, password);
      setSuccess("Profile updated successfully!");
      setPassword("");
      setTimeout(() => {
        setSuccess("");
        setModalOpen(false);
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  }

  if (!user) return null;

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <>
      <header className="backdrop-blur-md bg-slate-950/60 border-b border-slate-900/80 sticky top-0 z-40">
        {/* Top Loading Progress Line */}
        {loading && (
          <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-slate-950 overflow-hidden z-50">
            <div className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-500 animate-loading-progress absolute rounded-none" />
          </div>
        )}

        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-extrabold tracking-tight flex items-center gap-2.5 hover:opacity-90 transition-opacity">
            <div className="p-1.5 bg-indigo-500/10 rounded-none border border-indigo-500/20">
              <svg className="w-5 h-5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12h20M16 5l6 7-6 7" />
                <circle cx="5" cy="12" r="3" fill="currentColor" />
              </svg>
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-indigo-100 to-violet-200">
              Rugas Technologies
            </span>
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2.5 px-3 py-1.5 border border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900/80 active:bg-slate-900 transition-colors rounded-none focus:outline-none"
            >
              <span className="w-7 h-7 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold text-xs flex items-center justify-center rounded-none">
                {initials}
              </span>
              <span className="text-sm font-semibold text-slate-200 max-w-[120px] truncate hidden sm:inline">
                {user.name}
              </span>
              <span className="text-slate-500 text-xs">▼</span>
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-48 bg-slate-950 border border-slate-800 shadow-xl rounded-none py-1.5 z-50 overflow-hidden"
                >
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      setModalOpen(true);
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors font-medium"
                  >
                    Profile Settings
                  </button>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-950/20 transition-colors font-medium border-t border-slate-900"
                  >
                    Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Profile Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="bg-slate-900 border border-slate-800/80 p-6 w-full max-w-md shadow-2xl z-10 rounded-none relative"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-lg transition-colors focus:outline-none"
              >
                ✕
              </button>

              <h2 className="text-xl font-bold text-slate-100 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Profile Settings</h2>

              <form onSubmit={handleUpdateProfile} className="space-y-4">
                {error && (
                  <div className="bg-rose-500/10 border border-rose-500/20 rounded-none p-3">
                    <p className="text-rose-400 text-sm font-medium">{error}</p>
                  </div>
                )}
                {success && (
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-none p-3">
                    <p className="text-emerald-400 text-sm font-medium">{success}</p>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full glass-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full glass-input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    New Password (Optional)
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Leave blank to keep current"
                    className="w-full glass-input"
                  />
                </div>

                <div className="flex justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors text-sm rounded-none font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white transition-all text-sm rounded-none font-medium disabled:opacity-50"
                  >
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
