import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/client";
import TokenRow from "../components/TokenRow";
import AddTokenForm from "../components/AddTokenForm";
import { motion, AnimatePresence } from "framer-motion";

export default function QueueDetailPage() {
  const { id } = useParams();
  const [queue, setQueue] = useState(null);
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadQueue() {
    setLoading(true);
    const { data } = await api.get(`/queues/${id}`);
    setQueue(data.queue);
    setTokens(data.tokens); // already sorted by position from the backend
    setLoading(false);
  }

  useEffect(() => {
    loadQueue();
  }, [id]);

  async function handleAdd(label) {
    await api.post(`/queues/${id}/tokens`, { label });
    loadQueue();
  }

  async function handleMove(tokenId, direction) {
    await api.patch(`/tokens/${tokenId}/move`, { direction });
    loadQueue();
  }

  async function handleServe(tokenId) {
    await api.patch(`/tokens/${tokenId}/serve`);
    loadQueue();
  }

  async function handleCancel(tokenId) {
    await api.patch(`/tokens/${tokenId}/cancel`);
    loadQueue();
  }

  if (loading) return <p className="p-6 text-gray-500">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Link to="/" className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
        ← Back to Queues
      </Link>

      <div className="flex justify-between items-center mt-2 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{queue.name}</h1>
        <Link to={`/queues/${id}/dashboard`} className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
          View Dashboard →
        </Link>
      </div>

      <AddTokenForm onAdd={handleAdd} />

      {tokens.length === 0 ? (
        <p className="text-gray-500">No one is waiting in this queue.</p>
      ) : (
        <motion.div layout className="space-y-2">
          <AnimatePresence initial={false}>
            {tokens.map((token, index) => (
              <TokenRow
                key={token._id}
                token={token}
                position={index + 1}
                isFirst={index === 0}
                isLast={index === tokens.length - 1}
                onMove={handleMove}
                onServe={handleServe}
                onCancel={handleCancel}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
