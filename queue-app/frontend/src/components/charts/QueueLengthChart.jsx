import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="backdrop-blur-md bg-slate-950/90 border border-slate-800 p-3.5 shadow-2xl rounded-none">
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
          {label}
        </p>
        <p className="text-sm font-bold text-indigo-400 mt-1">
          Joined: <span className="text-white">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function QueueLengthChart({ dailyJoins }) {
  if (!dailyJoins || dailyJoins.length === 0) {
    return (
      <div className="glass-card p-6 text-center border-dashed border-slate-800 bg-slate-950/10 rounded-none">
        <p className="text-slate-500 text-sm font-medium">
          Not enough data yet to show a trend.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card p-5 rounded-none">
      <h3 className="font-bold text-slate-100 mb-6 text-sm uppercase tracking-wider text-slate-400">
        Activity Volume (Last 14 Days)
      </h3>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={dailyJoins} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" opacity={0.4} />
          <XAxis
            dataKey="date"
            fontSize={11}
            stroke="#475569"
            tickLine={false}
            dy={8}
            fontFamily="monospace"
          />
          <YAxis
            allowDecimals={false}
            fontSize={11}
            stroke="#475569"
            tickLine={false}
            dx={-4}
            fontFamily="monospace"
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="count"
            stroke="#6366f1"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorCount)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
