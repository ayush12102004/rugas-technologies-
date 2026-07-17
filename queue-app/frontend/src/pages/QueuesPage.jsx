import { useEffect, useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import QueueCard from "../components/QueueCard";
import { motion, AnimatePresence } from "framer-motion";

export default function QueuesPage() {
  const { user } = useAuth();
  const [queues, setQueues] = useState([]);
  const [name, setName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadQueues() {
    setLoading(true);
    try {
      const { data } = await api.get("/queues");
      setQueues(data);
    } catch (err) {
      console.error("Failed to load flows:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadQueues();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await api.post("/queues", { name });
      setName("");
      loadQueues();
    } catch (err) {
      console.error("Failed to create flow:", err);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this flow and purge all its active tickets?")) return;
    try {
      await api.delete(`/queues/${id}`);
      loadQueues();
    } catch (err) {
      console.error("Failed to delete flow:", err);
    }
  }

  const filteredQueues = queues.filter((q) =>
    q.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 relative z-10">
      {/* Welcome Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
          Flow Manager
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Welcome back, {user?.name || "Administrator"}. Monitor and scale your queue environments.
        </p>
      </div>

      {/* Creation & Filter Panel */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        {/* Create Queue Widget */}
        <form onSubmit={handleCreate} className="md:col-span-3 glass-card p-4 flex gap-2.5 items-center rounded-none">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Initialize new flow (e.g. Front Desk)"
            className="flex-1 glass-input py-2 rounded-none"
            required
          />
          <button type="submit" className="px-5 py-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-semibold text-sm rounded-none transition-all duration-200 shadow-md hover:shadow-indigo-500/10 active:scale-[0.98]">
            Create
          </button>
        </form>

        {/* Search Filter Widget */}
        <div className="md:col-span-2 glass-card p-4 flex items-center gap-2.5 rounded-none">
          <div className="text-slate-500 pl-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search flows..."
            className="w-full bg-transparent border-none text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-0 rounded-none"
          />
        </div>
      </div>

      {/* Main Flows Grid */}
      {loading ? (
        <div className="space-y-4 animate-skeleton-glow">
          {[1, 2, 3].map((n) => (
            <div key={n} className="border border-slate-900 bg-slate-900/20 p-5 flex items-center justify-between h-[84px] rounded-none">
              <div className="flex items-center gap-4 w-1/2">
                <div className="w-11 h-11 bg-slate-950 border border-slate-900 rounded-none" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-slate-950 border border-slate-900 w-3/4 rounded-none" />
                  <div className="h-3 bg-slate-950 border border-slate-900 w-1/2 rounded-none" />
                </div>
              </div>
              <div className="flex gap-2.5 w-1/3 justify-end">
                <div className="w-24 h-9 bg-slate-950 border border-slate-900 rounded-none" />
                <div className="w-20 h-9 bg-slate-950 border border-slate-900 rounded-none" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredQueues.length === 0 ? (
        <div className="glass-card p-12 text-center border-dashed border-slate-800 bg-slate-950/20 rounded-none">
          <div className="mx-auto w-12 h-12 rounded-none bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mb-4">
            🔍
          </div>
          <p className="text-slate-400 font-semibold text-sm">No queues found</p>
          <p className="text-slate-600 text-xs mt-1">
            {searchQuery ? "Try adjusting your search criteria." : "Create your first queue above to get started."}
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <AnimatePresence mode="popLayout">
            {filteredQueues.map((q) => (
              <motion.div
                key={q._id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <QueueCard queue={q} onDelete={handleDelete} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
