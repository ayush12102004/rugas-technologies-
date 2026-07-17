import { motion } from "framer-motion";

export default function TokenRow({
  token,
  position,
  isFirst,
  isLast,
  onMove,
  onServe,
  onCancel,
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ type: "spring", stiffness: 450, damping: 35 }}
      className="flex items-center justify-between glass-card p-4 hover:border-slate-700/60 hover:shadow-indigo-500/5 transition-all duration-200 rounded-none"
    >
      <div className="flex items-center gap-3.5">
        <span className="w-8 h-8 flex items-center justify-center bg-slate-950 text-slate-400 border border-slate-800 text-xs font-bold rounded-none font-mono">
          #{position}
        </span>
        <div>
          <p className="font-bold text-slate-200 text-sm tracking-tight">{token.label}</p>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Joined {new Date(token.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {/* Reordering Controls */}
        <button
          onClick={() => onMove(token._id, "up")}
          disabled={isFirst}
          title="Move up"
          className="w-8 h-8 rounded-none border border-slate-800 flex items-center justify-center transition-all bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white disabled:opacity-20 disabled:pointer-events-none focus:outline-none"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
          </svg>
        </button>
        <button
          onClick={() => onMove(token._id, "down")}
          disabled={isLast}
          title="Move down"
          className="w-8 h-8 rounded-none border border-slate-800 flex items-center justify-center transition-all bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-white disabled:opacity-20 disabled:pointer-events-none focus:outline-none"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </button>

        {/* Serve Control */}
        <button
          onClick={() => onServe(token._id)}
          title="Mark Served"
          className="ml-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-600 text-emerald-400 hover:text-white rounded-none text-xs font-bold transition-all duration-200 focus:outline-none"
        >
          Serve
        </button>

        {/* Cancel Control */}
        <button
          onClick={() => onCancel(token._id)}
          title="Cancel Ticket"
          className="p-1.5 border border-rose-950/20 bg-rose-500/10 hover:bg-rose-600 text-rose-400 hover:text-white rounded-none transition-all duration-200 focus:outline-none"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}
