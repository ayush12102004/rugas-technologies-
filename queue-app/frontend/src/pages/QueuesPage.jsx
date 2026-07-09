import { useEffect, useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import QueueCard from "../components/QueueCard";

export default function QueuesPage() {
  const { user, logout } = useAuth();
  const [queues, setQueues] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadQueues() {
    setLoading(true);
    const { data } = await api.get("/queues");
    setQueues(data);
    setLoading(false);
  }

  useEffect(() => {
    loadQueues();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    await api.post("/queues", { name });
    setName("");
    loadQueues();
  }

  async function handleDelete(id) {
    if (!confirm("Delete this queue and all its tokens?")) return;
    await api.delete(`/queues/${id}`);
    loadQueues();
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Queues</h1>
      </div>

      <form onSubmit={handleCreate} className="flex flex-col sm:flex-row gap-2 mb-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New queue name (e.g. Front Desk)"
          className="flex-1 border border-gray-300 rounded-none px-3 py-2 focus:ring-1 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all duration-200 text-sm"
        />
        <button className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-4 py-2.5 sm:py-2 rounded-none transition-colors duration-200 font-medium text-sm">Create</button>
      </form>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : queues.length === 0 ? (
        <p className="text-gray-500">No queues yet. Create one above.</p>
      ) : (
        <div className="space-y-3">
          {queues.map((q) => (
            <QueueCard key={q._id} queue={q} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
