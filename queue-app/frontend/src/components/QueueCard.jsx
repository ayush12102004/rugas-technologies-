import { Link } from "react-router-dom";

export default function QueueCard({ queue, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-5 flex items-center justify-between">
      <div>
        <h3 className="font-semibold text-lg">{queue.name}</h3>
        <p className="text-sm text-gray-500">
          Created {new Date(queue.createdAt).toLocaleDateString()}
        </p>
      </div>
      <div className="flex gap-2">
        <Link
          to={`/queues/${queue._id}`}
          className="px-3 py-1.5 bg-blue-600 text-white rounded text-sm"
        >
          Open
        </Link>
        <Link
          to={`/queues/${queue._id}/dashboard`}
          className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm"
        >
          Dashboard
        </Link>
        <button
          onClick={() => onDelete(queue._id)}
          className="px-3 py-1.5 bg-red-50 text-red-600 rounded text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
