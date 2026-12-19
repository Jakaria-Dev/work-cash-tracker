const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let entries = [];

app.get("/entries", (req, res) => {
  res.json(entries);
});

app.post("/entries", (req, res) => {
  const { title, amount, bucket } = req.body;
  if (!title || amount === undefined || !bucket) {
    return res.status(400).json({ error: "title, amount, and bucket are required" });
  }

  const newEntry = {
    id: Date.now(),
    title: String(title).trim(),
    amount: Number(amount),
    bucket,
  };

  entries.push(newEntry);
  res.status(201).json(newEntry);
});

app.delete("/entries/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = entries.length;
  entries = entries.filter((item) => item.id !== id);

  if (entries.length === before) {
    return res.status(404).json({ error: "Entry not found" });
  }

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});