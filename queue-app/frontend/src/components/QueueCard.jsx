import { Link } from "react-router-dom";

export default function QueueCard({ queue, onDelete }) {
  return (
    <div className="bg-white rounded-none shadow-sm border border-gray-200 p-5 flex items-center justify-between hover:shadow-md transition-shadow duration-200">
      <div>
        <h3 className="font-semibold text-lg text-gray-900">{queue.name}</h3>
        <p className="text-sm text-gray-500">
          Created {new Date(queue.createdAt).toLocaleDateString()}
        </p>
      </div>
      <div className="flex gap-2">
        <Link
          to={`/queues/${queue._id}`}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-none text-sm transition-colors duration-200"
        >
          Open
        </Link>
        <Link
          to={`/queues/${queue._id}/dashboard`}
          className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 border border-gray-200 rounded-none text-sm transition-colors duration-200"
        >
          Dashboard
        </Link>
        <button
          onClick={() => onDelete(queue._id)}
          className="px-3 py-1.5 bg-red-50 hover:bg-red-100 active:bg-red-200 text-red-600 border border-red-200 rounded-none text-sm transition-colors duration-200"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
