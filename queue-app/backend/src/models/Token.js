const mongoose = require("mongoose");

const tokenSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true }, // person's name / token label
    queue: { type: mongoose.Schema.Types.ObjectId, ref: "Queue", required: true, index: true },
    position: { type: Number, required: true }, // determines order within a queue
    status: {
      type: String,
      enum: ["WAITING", "SERVED", "CANCELLED"],
      default: "WAITING",
      index: true,
    },
    servedAt: { type: Date, default: null },
    cancelledAt: { type: Date, default: null },
  },
  { timestamps: true } // createdAt = when they joined the queue
);

module.exports = mongoose.model("Token", tokenSchema);
