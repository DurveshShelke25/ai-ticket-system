const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");

const app = express();

// Model
const Ticket = require("./models/Ticket");

// Middleware
app.use(cors());
app.use(express.json());


// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server working 🚀");
});


// ✅ CREATE TICKET
app.post("/ticket", async (req, res) => {
  try {
    const { title, description } = req.body;

    const aiResponse = await axios.post("http://127.0.0.1:5000/classify", {
      text: description
    });

    const category = aiResponse.data.category;

    const ticket = new Ticket({
      title,
      description,
      category
    });

    await ticket.save();

    res.json(ticket);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});


// ✅ GET ALL TICKETS (THIS FIXES YOUR ERROR)
app.get("/tickets", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.json(tickets);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
});




// ✅ CONNECT DB
mongoose.connect("mongodb://127.0.0.1:27017/ticket-system")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


// ✅ START SERVER
app.listen(4000, () => {
  console.log("Server running on port 4000");
});