const express = require("express");
const app = express();

app.use(express.json());

// In-memory key-value store (RAM based)
const store = new Map();

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    node: process.env.NODE_NAME || "unknown-node"
  });
});

// Store key-value
app.post("/set", (req, res) => {
  const { key, value } = req.body;

  if (!key || value === undefined) {
    return res.status(400).json({
      error: "Key and value are required"
    });
  }

  store.set(key, value);

  res.json({
    message: "Key stored successfully",
    key,
    value,
    node: process.env.NODE_NAME || "unknown-node"
  });
});

// Get value by key
app.get("/get/:key", (req, res) => {
  const { key } = req.params;

  if (!store.has(key)) {
    return res.status(404).json({
      error: "Key not found",
      node: process.env.NODE_NAME || "unknown-node"
    });
  }

  res.json({
    key,
    value: store.get(key),
    node: process.env.NODE_NAME || "unknown-node"
  });
});

// Delete key
app.delete("/delete/:key", (req, res) => {
  const { key } = req.params;

  if (!store.has(key)) {
    return res.status(404).json({
      error: "Key not found",
      node: process.env.NODE_NAME || "unknown-node"
    });
  }

  store.delete(key);

  res.json({
    message: "Key deleted successfully",
    key,
    node: process.env.NODE_NAME || "unknown-node"
  });
});

// Debug route to see all data
app.get("/all", (req, res) => {
  res.json({
    node: process.env.NODE_NAME || "unknown-node",
    data: Object.fromEntries(store)
  });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`KV Node running on port ${PORT}`);
});