# Dockerized Distributed Key-Value Store

A scalable, distributed key-value store system built with Node.js and Docker.

## Quick Start

```bash
docker-compose up --build
```

Services will be available at:
- Load Balancer: http://localhost:5050
- Node 1: http://localhost:5001
- Node 2: http://localhost:5002
- Node 3: http://localhost:5003

## API Examples

```bash
# Set a key
curl -X POST http://localhost:5050/set \
  -H "Content-Type: application/json" \
  -d '{"key": "mykey", "value": "myvalue"}'

# Get a key
curl http://localhost:5050/get/mykey

# Delete a key
curl -X DELETE http://localhost:5050/delete/mykey

# Health check
curl http://localhost:5050/health
```

See README.md for full documentation.
