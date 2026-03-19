const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  status: { type: String, default: "Open" },
  assignedTo: { type: String, default: "Unassigned" },
  createdAt: { type: Date, default: Date.now },
  resolvedAt: Date,
  rating: Number
});

module.exports = mongoose.model("Ticket", ticketSchema);