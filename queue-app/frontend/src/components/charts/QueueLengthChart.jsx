import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function QueueLengthChart({ dailyJoins }) {
  if (!dailyJoins || dailyJoins.length === 0) {
    return <p className="text-gray-500 text-sm">Not enough data yet to show a trend.</p>;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-none p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
      <h3 className="font-semibold text-gray-900 mb-4">Tokens Joined Per Day (last 14 days)</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={dailyJoins}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" fontSize={12} stroke="#6b7280" />
          <YAxis allowDecimals={false} fontSize={12} stroke="#6b7280" />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
