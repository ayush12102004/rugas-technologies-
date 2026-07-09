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
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-6">
      <input
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder="Person / token name (e.g. John D.)"
        className="flex-1 border border-gray-300 rounded-none px-3 py-2 focus:ring-1 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all duration-200 text-sm"
      />
      <button className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-4 py-2.5 sm:py-2 rounded-none transition-colors duration-200 font-medium text-sm whitespace-nowrap">
        Add to Queue
      </button>
    </form>
  );
}
