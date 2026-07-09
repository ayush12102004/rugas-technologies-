import { motion } from "framer-motion";

export default function TokenRow({ token, position, isFirst, isLast, onMove, onServe, onCancel }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ type: "spring", stiffness: 500, damping: 40 }}
      className="flex items-center justify-between bg-white border border-gray-200 rounded-none px-4 py-3 shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex items-center gap-3">
        <span className="w-7 h-7 flex items-center justify-center bg-blue-50 border border-blue-200 text-blue-700 text-sm font-bold rounded-none">
          {position}
        </span>
        <div>
          <p className="font-semibold text-gray-800">{token.label}</p>
          <p className="text-xs text-gray-400">
            Joined {new Date(token.createdAt).toLocaleTimeString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onMove(token._id, "up")}
          disabled={isFirst}
          title="Move up"
          className="w-8 h-8 rounded-none border border-gray-300 flex items-center justify-center transition-all duration-200 bg-white hover:bg-gray-50 active:bg-gray-100 disabled:opacity-30 disabled:pointer-events-none group"
        >
          <span className="transform transition-transform duration-200 group-hover:-translate-y-0.5">
            ↑
          </span>
        </button>
        <button
          onClick={() => onMove(token._id, "down")}
          disabled={isLast}
          title="Move down"
          className="w-8 h-8 rounded-none border border-gray-300 flex items-center justify-center transition-all duration-200 bg-white hover:bg-gray-50 active:bg-gray-100 disabled:opacity-30 disabled:pointer-events-none group"
        >
          <span className="transform transition-transform duration-200 group-hover:translate-y-0.5">
            ↓
          </span>
        </button>
        <button
          onClick={() => onServe(token._id)}
          className="ml-2 px-3 py-1.5 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white rounded-none text-sm transition-colors duration-200"
        >
          Serve
        </button>
        <button
          onClick={() => onCancel(token._id)}
          className="px-3 py-1.5 bg-red-50 hover:bg-red-100 active:bg-red-200 text-red-600 border border-red-200 rounded-none text-sm transition-colors duration-200"
        >
          Cancel
        </button>
      </div>
    </motion.div>
  );
}
