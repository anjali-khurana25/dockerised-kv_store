# Dockerized Distributed Key-Value Store

A scalable, distributed key-value store system built with Node.js and Docker. This project demonstrates distributed systems concepts using a load-balanced architecture with multiple KV nodes and intelligent routing.

## 🎯 Overview

This project implements a distributed key-value store with the following components:

- **Load Balancer**: Smart router that distributes requests across multiple KV nodes
- **KV Nodes**: Three independent nodes that store and retrieve key-value pairs
- **Docker Compose**: Orchestrates all services for easy deployment

### Architecture

```
                              ┌─────────────────┐
                              │   Load Balancer │
                              │   (Port 5050)   │
                              └────────┬────────┘
                                       │
                    ┌──────────────────┼──────────────────┐
                    │                  │                  │
            ┌───────▼───────┐  ┌───────▼───────┐  ┌───────▼───────┐
            │    Node 1     │  │    Node 2     │  │    Node 3     │
            │  (Port 5001)  │  │  (Port 5002)  │  │  (Port 5003)  │
            └───────────────┘  └───────────────┘  └───────────────┘
```

## ✨ Features

- **Distributed Storage**: Data is distributed across 3 nodes using consistent hashing based on key prefixes
- **Load Balancing**: Smart routing mechanism that directs requests to appropriate nodes
- **In-Memory Storage**: Fast key-value operations using Node.js Map
- **Containerized**: Docker and Docker Compose for easy deployment
- **Health Checks**: Built-in health check endpoints
- **REST API**: Simple HTTP endpoints for all operations

## 🚀 Quick Start

### Prerequisites

- Docker
- Docker Compose
- Node.js (for local development, optional)

### Running with Docker Compose

1. Clone the repository:
```bash
git clone https://github.com/yourusername/dockerized-distributed-kv-store.git
cd dockerized-distributed-kv-store
```

2. Start all services:
```bash
docker-compose up --build
```

3. Services will be available at:
   - Load Balancer: `http://localhost:5050`
   - Node 1: `http://localhost:5001`
   - Node 2: `http://localhost:5002`
   - Node 3: `http://localhost:5003`

### Running Locally (without Docker)

**For KV Node:**
```bash
cd kv-node
npm install
PORT=5001 NODE_NAME=node1 npm start
```

**For Load Balancer:**
```bash
cd load-balancer
npm install
npm start
```

## 📡 API Endpoints

### Health Check

**Endpoint:** `GET /health`

Check if the service is running:

```bash
curl http://localhost:5050/health
```

**Response:**
```json
{
  "status": "ok",
  "service": "load-balancer",
  "mode": "smart-routing"
}
```

### Set a Key-Value Pair

**Endpoint:** `POST /set`

Store a key-value pair (routed through load balancer):

```bash
curl -X POST http://localhost:5050/set \
  -H "Content-Type: application/json" \
  -d '{"key": "username", "value": "john_doe"}'
```

**Response:**
```json
{
  "routedTo": "http://node1:5001",
  "data": {
    "message": "Key stored successfully",
    "key": "username",
    "value": "john_doe",
    "node": "node1"
  }
}
```

### Get a Value

**Endpoint:** `GET /get/:key`

Retrieve a value by key:

```bash
curl http://localhost:5050/get/username
```

**Response:**
```json
{
  "routedTo": "http://node1:5001",
  "data": {
    "key": "username",
    "value": "john_doe",
    "node": "node1"
  }
}
```

### Delete a Key

**Endpoint:** `DELETE /delete/:key`

Delete a key-value pair:

```bash
curl -X DELETE http://localhost:5050/delete/username
```

**Response:**
```json
{
  "routedTo": "http://node1:5001",
  "data": {
    "message": "Key deleted successfully",
    "key": "username",
    "node": "node1"
  }
}
```

### Get All Data (Node-specific)

**Endpoint:** `GET /all`

View all data stored in a specific node (direct access):

```bash
curl http://localhost:5001/all
```

**Response:**
```json
{
  "node": "node1",
  "data": {
    "alice": "user1",
    "bob": "user2"
  }
}
```

## 🔄 Routing Strategy

The load balancer uses **key-based consistent hashing** to route requests:

- **Keys A-I** → Node 1 (Port 5001)
- **Keys J-R** → Node 2 (Port 5002)
- **Keys S-Z** → Node 3 (Port 5003)

This ensures that the same key always routes to the same node, maintaining data consistency.

## 📁 Project Structure

```
dockerized-distributed-kv-store/
├── docker-compose.yml          # Docker Compose configuration
├── README.md                   # This file
├── kv-node/
│   ├── Dockerfile              # KV Node Docker image
│   ├── index.js                # KV Node application
│   └── package.json            # Dependencies
└── load-balancer/
    ├── Dockerfile              # Load Balancer Docker image
    ├── index.js                # Load Balancer application
    └── package.json            # Dependencies
```

## 🛠️ Technology Stack

- **Runtime**: Node.js 18 & 20
- **Framework**: Express.js
- **HTTP Client**: Axios
- **Containerization**: Docker & Docker Compose
- **Storage**: In-Memory (Node.js Map)

## 📊 Use Cases

- Learning distributed systems concepts
- Understanding load balancing
- Experimenting with distributed data storage
- Building microservices architectures
- Container orchestration practice

## 🔧 Development

### Building Docker Images

```bash
# Build specific image
docker build -t kv-node:latest ./kv-node
docker build -t load-balancer:latest ./load-balancer

# Or use compose to build all
docker-compose build
```

### Viewing Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f load-balancer
docker-compose logs -f node1
```

### Stopping Services

```bash
docker-compose down
```

## 📝 Environment Variables

**KV Node:**
- `PORT`: Port to run the node on (default: 5001)
- `NODE_NAME`: Name identifier for the node (default: unknown-node)

**Load Balancer:**
- No environment variables currently used

## 🐛 Troubleshooting

### Services not connecting
- Ensure Docker Compose is using the correct service names (node1, node2, node3)
- Check that ports aren't already in use: `lsof -i :5050`

### Key not found in expected node
- Verify the key routing logic in load-balancer/index.js
- Check which node the key was routed to in the response

### Container won't start
- Check logs: `docker-compose logs <service_name>`
- Verify dependencies installed: `docker-compose build --no-cache`

## 🚀 Future Enhancements

- [ ] Persistent storage (database)
- [ ] Replication across nodes
- [ ] Automatic failover
- [ ] Data compression
- [ ] Authentication and authorization
- [ ] Kubernetes deployment
- [ ] Metrics and monitoring
- [ ] Admin UI dashboard

## 📄 License

This project is licensed under the ISC License - see the package.json files for details.

## 👨‍💻 Author

Created by Nidhi Khurana

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Express.js Guide](https://expressjs.com/)
- [Distributed Systems Concepts](https://en.wikipedia.org/wiki/Distributed_computing)
- [Consistent Hashing](https://en.wikipedia.org/wiki/Consistent_hashing)

---

**Happy coding! 🎉**
