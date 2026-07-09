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
        <h1 className="text-2xl font-bold">My Queues</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">{user?.name}</span>
          <button onClick={logout} className="text-sm text-red-600">
            Logout
          </button>
        </div>
      </div>

      <form onSubmit={handleCreate} className="flex gap-2 mb-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New queue name (e.g. Front Desk)"
          className="flex-1 border rounded px-3 py-2"
        />
        <button className="bg-blue-600 text-white px-4 rounded">Create</button>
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
