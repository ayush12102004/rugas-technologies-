import { Link } from "react-router-dom";

export default function QueueCard({ queue, onDelete }) {
  const formattedDate = new Date(queue.createdAt).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="glass-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:-translate-y-0.5 hover:shadow-indigo-500/5 hover:border-slate-700/60 transition-all duration-300 rounded-none">
      <div className="flex items-start gap-4">
        {/* Animated Stack Icon */}
        <div className="p-3 bg-indigo-500/10 rounded-none border border-indigo-500/20 text-indigo-400 mt-1">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5A3.375 3.375 0 0010.125 2.25H3.75m16.5 15a2.25 2.25 0 00-2.25-2.25H3.75m16.5 15H3.75m0-18v18" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-lg text-slate-100 transition-colors">
            {queue.name}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 font-medium">
            <svg className="w-3.5 h-3.5 text-slate-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Created {formattedDate}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 self-end sm:self-center">
        <Link
          to={`/queues/${queue._id}`}
          className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-none text-sm font-semibold shadow-lg hover:shadow-indigo-500/20 transition-all duration-200"
        >
          Open Queue
        </Link>
        <Link
          to={`/queues/${queue._id}/dashboard`}
          className="px-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white rounded-none text-sm font-semibold transition-all duration-200"
        >
          Analytics
        </Link>
        <button
          onClick={() => onDelete(queue._id)}
          title="Delete Queue"
          className="p-2 border border-rose-950/20 bg-rose-500/10 hover:bg-rose-500 hover:text-white text-rose-400 rounded-none transition-all duration-200 focus:outline-none"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
        </button>
      </div>
    </div>
  );
}
