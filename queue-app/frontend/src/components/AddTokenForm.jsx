import { useState } from "react";

export default function AddTokenForm({ onAdd }) {
  const [label, setLabel] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!label.trim()) return;
    await onAdd(label);
    setLabel("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder="Person / token name (e.g. John D.)"
        className="flex-1 border rounded px-3 py-2"
      />
      <button className="bg-blue-600 text-white px-4 rounded">Add to Queue</button>
    </form>
  );
}
