export default function TokenRow({ token, position, isFirst, isLast, onMove, onServe, onCancel }) {
  return (
    <div className="flex items-center justify-between bg-white border rounded-lg px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
          {position}
        </span>
        <div>
          <p className="font-medium">{token.label}</p>
          <p className="text-xs text-gray-400">
            Joined {new Date(token.createdAt).toLocaleTimeString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onMove(token._id, "up")}
          disabled={isFirst}
          title="Move up"
          className="w-8 h-8 rounded border disabled:opacity-30"
        >
          ↑
        </button>
        <button
          onClick={() => onMove(token._id, "down")}
          disabled={isLast}
          title="Move down"
          className="w-8 h-8 rounded border disabled:opacity-30"
        >
          ↓
        </button>
        <button
          onClick={() => onServe(token._id)}
          className="ml-2 px-3 py-1.5 bg-green-600 text-white rounded text-sm"
        >
          Serve
        </button>
        <button
          onClick={() => onCancel(token._id)}
          className="px-3 py-1.5 bg-red-50 text-red-600 rounded text-sm"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
