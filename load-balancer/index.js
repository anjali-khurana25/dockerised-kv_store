const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// Docker service names (NOT localhost)
const NODES = [
  "http://node1:5001",
  "http://node2:5002",
  "http://node3:5003"
];

// Decide node based on first character of key
function getNodeForKey(key) {
  const firstChar = key[0].toLowerCase();

  if (firstChar >= "a" && firstChar <= "i") {
    return NODES[0];
  } else if (firstChar >= "j" && firstChar <= "r") {
    return NODES[1];
  } else {
    return NODES[2];
  }
}

// Health route
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "load-balancer",
    mode: "smart-routing"
  });
});

// Forward POST /set
app.post("/set", async (req, res) => {
  try {
    const { key } = req.body;

    if (!key) {
      return res.status(400).json({
        error: "Key is required"
      });
    }

    const targetNode = getNodeForKey(key);

    const response = await axios.post(`${targetNode}/set`, req.body);

    res.json({
      routedTo: targetNode,
      data: response.data
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to forward SET request",
      details: error.response?.data || error.message
    });
  }
});

// Forward GET /get/:key
app.get("/get/:key", async (req, res) => {
  try {
    const { key } = req.params;

    const targetNode = getNodeForKey(key);

    const response = await axios.get(`${targetNode}/get/${key}`);

    res.json({
      routedTo: targetNode,
      data: response.data
    });
  } catch (error) {
    const status = error.response?.status || 500;

    res.status(status).json({
      error: "Failed to forward GET request",
      details: error.response?.data || error.message
    });
  }
});

// Forward DELETE /delete/:key
app.delete("/delete/:key", async (req, res) => {
  try {
    const { key } = req.params;

    const targetNode = getNodeForKey(key);

    const response = await axios.delete(`${targetNode}/delete/${key}`);

    res.json({
      routedTo: targetNode,
      data: response.data
    });
  } catch (error) {
    const status = error.response?.status || 500;

    res.status(status).json({
      error: "Failed to forward DELETE request",
      details: error.response?.data || error.message
    });
  }
});

// Forward GET /all and combine data from all nodes
app.get("/all", async (req, res) => {
  try {
    const responses = await Promise.all([
      axios.get(`${NODES[0]}/all`),
      axios.get(`${NODES[1]}/all`),
      axios.get(`${NODES[2]}/all`)
    ]);

    const combinedData = {
      ...responses[0].data.data,
      ...responses[1].data.data,
      ...responses[2].data.data
    };

    res.json({
      data: combinedData
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch data from all nodes",
      details: error.response?.data || error.message
    });
  }
});

// START THE LOAD BALANCER SERVER
const PORT = 5050;

app.listen(PORT, () => {
  console.log(`Load Balancer running on port ${PORT}`);
});