import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/client";
import WaitTimeChart from "../components/charts/WaitTimeChart";
import QueueLengthChart from "../components/charts/QueueLengthChart";

export default function DashboardPage() {
  const { id } = useParams();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const { data } = await api.get(`/analytics/${id}`);
        setAnalytics(data);
      } catch (err) {
        console.error("Failed to load telemetry:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-10 animate-skeleton-glow">
        <div className="h-5 bg-slate-900 border border-slate-800 w-24 mb-6 rounded-none" />
        <div className="h-9 bg-slate-900 border border-slate-800 w-1/2 mb-8 rounded-none" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-28 bg-slate-900 border border-slate-800 rounded-none" />
          ))}
        </div>
        <div className="h-72 bg-slate-900 border border-slate-800 rounded-none" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 relative z-10">
      {/* Navigation Headers */}
      <div className="flex items-center justify-between mb-8">
        <Link
          to={`/queues/${id}`}
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Queue
        </Link>
      </div>

      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-1 rounded-none">
          Telemetry Dashboard
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-white mt-3">
          Flow Performance
        </h1>
      </div>

      <div className="space-y-6">
        <WaitTimeChart {...analytics} />
        <QueueLengthChart dailyJoins={analytics.dailyJoins} />
      </div>
    </div>
  );
}
