export default function WaitTimeChart({ avgWaitMinutes, servedCount, cancelledCount, waitingCount }) {
  const stats = [
    { label: "Avg Wait Time", value: `${avgWaitMinutes} min` },
    { label: "Served", value: servedCount },
    { label: "Cancelled", value: cancelledCount },
    { label: "Currently Waiting", value: waitingCount },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-white border rounded-lg p-4 text-center">
          <p className="text-2xl font-bold">{s.value}</p>
          <p className="text-xs text-gray-500 mt-1">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
