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
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 mb-8">
      <input
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder="Enter person / ticket label (e.g. John D.)"
        className="flex-1 glass-input focus:ring-indigo-500/20 rounded-none"
        required
      />
      <button className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white rounded-none font-bold text-sm shadow-md hover:shadow-indigo-500/10 active:scale-[0.98] transition-all whitespace-nowrap focus:outline-none">
        Add to Queue
      </button>
    </form>
  );
}
