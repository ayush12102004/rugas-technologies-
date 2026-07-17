import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/client";
import TokenRow from "../components/TokenRow";
import AddTokenForm from "../components/AddTokenForm";
import { motion, AnimatePresence } from "framer-motion";

export default function QueueDetailPage() {
  const { id } = useParams();
  const [queue, setQueue] = useState(null);
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadQueue() {
    setLoading(true);
    try {
      const { data } = await api.get(`/queues/${id}`);
      setQueue(data.queue);
      setTokens(data.tokens); // already sorted by position from the backend
    } catch (err) {
      console.error("Failed to load queue details:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadQueue();
  }, [id]);

  async function handleAdd(label) {
    try {
      await api.post(`/queues/${id}/tokens`, { label });
      loadQueue();
    } catch (err) {
      console.error("Failed to add ticket:", err);
    }
  }

  async function handleMove(tokenId, direction) {
    try {
      await api.patch(`/tokens/${tokenId}/move`, { direction });
      loadQueue();
    } catch (err) {
      console.error("Failed to move ticket:", err);
    }
  }

  async function handleServe(tokenId) {
    try {
      await api.patch(`/tokens/${tokenId}/serve`);
      loadQueue();
    } catch (err) {
      console.error("Failed to serve ticket:", err);
    }
  }

  async function handleCancel(tokenId) {
    try {
      await api.patch(`/tokens/${tokenId}/cancel`);
      loadQueue();
    } catch (err) {
      console.error("Failed to cancel ticket:", err);
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-10 animate-skeleton-glow">
        <div className="h-5 bg-slate-900 border border-slate-800 w-24 mb-6 rounded-none" />
        <div className="h-9 bg-slate-900 border border-slate-800 w-1/2 mb-8 rounded-none" />
        <div className="h-12 bg-slate-900 border border-slate-800 w-full mb-8 rounded-none" />
        <div className="h-28 bg-slate-900 border border-slate-800 w-full mb-8 rounded-none" />
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div key={n} className="h-16 bg-slate-900 border border-slate-800 w-full rounded-none" />
          ))}
        </div>
      </div>
    );
  }

  if (!queue) {
    return (
      <div className="max-w-2xl mx-auto p-6 text-center">
        <p className="text-rose-400 font-semibold">Queue not found.</p>
        <Link to="/" className="text-sm text-indigo-400 hover:underline mt-2 inline-block">
          ← Back to Dashboard
        </Link>
      </div>
    );
  }

  const servingToken = tokens[0];
  const waitingTokens = tokens.slice(1);

  return (
    <div className="max-w-2xl mx-auto px-6 py-10 relative z-10">
      {/* Navigation Headers */}
      <div className="flex items-center justify-between mb-8">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Flows
        </Link>

        <Link
          to={`/queues/${id}/dashboard`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
        >
          View Telemetry
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
          </svg>
        </Link>
      </div>

      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-none">
          Active Environment
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-white mt-3">
          {queue.name}
        </h1>
      </div>

      {/* Add Token Widget */}
      <AddTokenForm onAdd={handleAdd} />

      {/* Now Serving Highlight Panel */}
      {servingToken && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card border-emerald-500/30 bg-gradient-to-br from-slate-900/60 via-slate-950/40 to-emerald-950/10 p-6 mb-8 relative overflow-hidden animate-pulse-emerald-square rounded-none"
        >
          <div className="absolute top-0 right-0 px-3 py-1 bg-emerald-500/15 border-b border-l border-emerald-500/25 text-emerald-400 font-extrabold uppercase tracking-wider text-[10px] rounded-none flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-none animate-ping" />
            Now Serving
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-lg rounded-none font-mono">
                #1
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-100 tracking-tight">
                  {servingToken.label}
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1">
                  Checked in at {new Date(servingToken.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-end sm:self-center">
              {tokens.length > 1 && (
                <button
                  onClick={() => handleMove(servingToken._id, "down")}
                  title="Move down"
                  className="w-10 h-10 rounded-none border border-slate-800 flex items-center justify-center transition-all bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white focus:outline-none"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
              )}
              <button
                onClick={() => handleServe(servingToken._id)}
                className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-sm rounded-none shadow-lg hover:shadow-emerald-500/20 active:scale-[0.98] transition-all focus:outline-none"
              >
                Complete Serve
              </button>
              <button
                onClick={() => handleCancel(servingToken._id)}
                className="p-2.5 border border-rose-950/20 bg-rose-500/10 hover:bg-rose-600 text-rose-400 hover:text-white rounded-none transition-all duration-200 focus:outline-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Remaining Waitlist Sequence */}
      <div className="mb-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Waiting Sequence ({waitingTokens.length})
        </h2>
      </div>

      {tokens.length === 0 ? (
        <div className="glass-card p-10 text-center border-dashed border-slate-800 bg-slate-950/10 rounded-none">
          <p className="text-slate-500 text-sm font-medium">Waitlist is currently empty.</p>
        </div>
      ) : waitingTokens.length === 0 ? (
        <div className="glass-card p-4 text-center border-dashed border-slate-800 bg-slate-950/10 rounded-none">
          <p className="text-slate-500 text-xs font-medium">No other waiting tickets.</p>
        </div>
      ) : (
        <motion.div layout className="space-y-3">
          <AnimatePresence initial={false} mode="popLayout">
            {waitingTokens.map((token, index) => (
              <motion.div
                key={token._id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 450, damping: 35 }}
              >
                <TokenRow
                  token={token}
                  position={index + 2}
                  isFirst={false} // since it is index 1+ it can always move up to swap with Now Serving
                  isLast={index === waitingTokens.length - 1}
                  onMove={handleMove}
                  onServe={handleServe}
                  onCancel={handleCancel}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
