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
      const { data } = await api.get(`/analytics/${id}`);
      setAnalytics(data);
      setLoading(false);
    }
    load();
  }, [id]);

  if (loading) return <p className="p-6 text-gray-500">Loading analytics...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-50 min-h-screen">
      <Link to={`/queues/${id}`} className="text-sm text-blue-600 hover:text-blue-700 transition-colors font-medium">
        ← Back to Queue
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mt-2 mb-6">Queue Analytics</h1>

      <div className="space-y-6">
        <WaitTimeChart {...analytics} />
        <QueueLengthChart dailyJoins={analytics.dailyJoins} />
      </div>
    </div>
  );
}
