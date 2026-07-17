export default function WaitTimeChart({
  avgWaitMinutes,
  servedCount,
  cancelledCount,
  waitingCount,
}) {
  const stats = [
    {
      label: "Avg Wait Time",
      value: `${avgWaitMinutes} min`,
      icon: (
        <svg className="w-4.5 h-4.5 text-indigo-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      borderColor: "border-indigo-500/20",
    },
    {
      label: "Tokens Served",
      value: servedCount,
      icon: (
        <svg className="w-4.5 h-4.5 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      borderColor: "border-emerald-500/20",
    },
    {
      label: "Cancelled",
      value: cancelledCount,
      icon: (
        <svg className="w-4.5 h-4.5 text-rose-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      borderColor: "border-rose-500/20",
    },
    {
      label: "Waiting",
      value: waitingCount,
      icon: (
        <svg className="w-4.5 h-4.5 text-amber-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
        </svg>
      ),
      borderColor: "border-amber-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className={`glass-card p-5 border ${s.borderColor} flex flex-col justify-between h-28 hover:-translate-y-0.5 transition-all duration-300 rounded-none`}
        >
          <div className="flex justify-between items-start">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
              {s.label}
            </span>
            <span className="p-1 bg-slate-950/40 rounded-none border border-slate-800/80">
              {s.icon}
            </span>
          </div>
          <p className="text-2xl font-black text-white mt-2 font-mono tracking-tight">
            {s.value}
          </p>
        </div>
      ))}
    </div>
  );
}
