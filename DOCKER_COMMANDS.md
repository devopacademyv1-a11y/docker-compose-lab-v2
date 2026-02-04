# Docker Commands - Step by Step Guide

## Quick Start - Complete Setup (Copy & Paste)

**Run these commands in order:**

```cmd
REM Step 0: Create network
docker network create myapp-network

REM Step 1: Run MongoDB (without authentication - simpler)
docker run -d --name mongodb_server -p 27017:27017 -v C:\Users\M2733\Downloads\mydata:/data/db mongo:latest

REM Step 2: Build and run backend
cd c:\Users\M2733\Downloads\docker\docker-compose-lab\server
docker build -t my-backend-server .
docker run -d --name backend --network myapp-network -p 5000:5000 --env-file C:\Users\M2733\Downloads\docker\docker-compose-lab\server\.env -e DB_HOST=host.docker.internal -e DB_NAME=testdb -e DB_PORT=27017 my-backend-server

REM Step 3: Build and run frontend
cd c:\Users\M2733\Downloads\docker\docker-compose-lab\client
docker build -t my-frontend-client .
docker run -d --name frontend --network myapp-network -p 80:80 my-frontend-client
```

**Verify everything is running:**
```cmd
docker ps
docker logs backend
docker logs frontend
```

---

## Complete Setup Workflow

**Follow these steps in order:**

1. Create Docker network
2. Run MongoDB container
3. Build and run backend server container (connected to network)
4. Build and run frontend client container (connected to network)

---

## Step 0: Create Docker Network (Required for Container Communication)

**Create a custom network so containers can communicate:**
```cmd
docker network create myapp-network
```

**List all networks:**
```cmd
docker network ls
```

**Remove a network (if needed):**
```cmd
docker network rm myapp-network
```

---

## Step 1: Run MongoDB Container

**Option A: Without Authentication (Simpler for Development)**
```cmd
docker run -d ^
  --name mongodb_server ^
  -p 27017:27017 ^
  -v C:\Users\M2733\Downloads\mydata:/data/db ^
  mongo:latest
```

**Option B: With Authentication (More Secure)**
```cmd
docker run -d ^
  --name mongodb_server ^
  -p 27017:27017 ^
  -e MONGO_INITDB_ROOT_USERNAME=salah ^
  -e MONGO_INITDB_ROOT_PASSWORD=salah ^
  -v C:\Users\M2733\Downloads\mydata:/data/db ^
  mongo:latest
```

**Note:** 
- Option A (no auth) is recommended for development - simpler and faster
- If you use Option A, make sure your `server/.env` file doesn't have `DB_USER` and `DB_PASSWORD` set (or comment them out)
- Option B requires authentication - use for production environments

**Check if MongoDB is running:**
```cmd
docker ps
```

**View MongoDB logs:**
```cmd
docker logs mongodb_server
```

**Stop MongoDB:**
```cmd
docker stop mongodb_server
```

**Start MongoDB again (if already created):**
```cmd
docker start mongodb_server
```

**Remove MongoDB container:**
```cmd
docker rm -f mongodb_server
```

---

## Step 2: Build and Run Server Container

**Build the server image:**
```cmd
cd c:\Users\M2733\Downloads\docker\docker-compose-lab\server
docker build -t my-backend-server .
```

**Important:** Make sure your `server/.env` file is configured correctly:
- For no authentication: Only `DB_HOST`, `DB_PORT`, and `DB_NAME` are needed
- For authentication: Uncomment `DB_USER` and `DB_PASSWORD` in the `.env` file

**Run the server container (connected to network, without authentication):**
```cmd
docker run -d ^
  --name backend ^
  --network myapp-network ^
  -p 5000:5000 ^
  --env-file C:\Users\M2733\Downloads\docker\docker-compose-lab\server\.env ^
  -e DB_HOST=host.docker.internal ^
  -e DB_NAME=testdb ^
  -e DB_PORT=27017 ^
  my-backend-server
```

**Note:** 
- The container is connected to `myapp-network` so the frontend can reach it
- The server uses `host.docker.internal` to connect to MongoDB running on the host
- MongoDB is running without authentication (no DB_USER/DB_PASSWORD needed)
- Make sure MongoDB container is running before starting the backend

**If using MongoDB with authentication, add these environment variables:**
```cmd
docker run -d ^
  --name backend ^
  --network myapp-network ^
  -p 5000:5000 ^
  --env-file C:\Users\M2733\Downloads\docker\docker-compose-lab\server\.env ^
  -e DB_HOST=host.docker.internal ^
  -e DB_USER=salah ^
  -e DB_PASSWORD=salah ^
  -e DB_NAME=testdb ^
  -e DB_PORT=27017 ^
  my-backend-server
```

**If backend container already exists, remove it first:**
```cmd
docker stop backend
docker rm backend
```

Then run again.

**Check server logs:**
```cmd
docker logs backend
```

---

## Step 3: Build and Run Client Container

**Build the client image:**
```cmd
cd c:\Users\M2733\Downloads\docker\docker-compose-lab\client
docker build -t my-frontend-client .
```

**Important:** If you've made changes to `nginx.conf`, you MUST rebuild the image before running the container.

**Run the client container (connected to same network):**
```cmd
docker run -d ^
  --name frontend ^
  --network myapp-network ^
  -p 80:80 ^
  my-frontend-client
```

**Note:** 
- The container is connected to `myapp-network` so it can communicate with the backend
- The client uses nginx proxy configuration to forward `/api/*` requests to `http://backend:5000`
- Make sure the backend container is running before starting the frontend

**If frontend container already exists, remove it first:**
```cmd
docker stop frontend
docker rm frontend
```

Then rebuild and run again.

---

## Useful Docker Commands

**List all running containers:**
```cmd
docker ps
```

**List all containers (including stopped):**
```cmd
docker ps -a
```

**View container logs:**
```cmd
docker logs <container_name>
```

**Follow logs in real-time:**
```cmd
docker logs -f <container_name>
```

**Stop a container:**
```cmd
docker stop <container_name>
```

**Start a stopped container:**
```cmd
docker start <container_name>
```

**Remove a container:**
```cmd
docker rm <container_name>
```

**Remove a container forcefully (if running):**
```cmd
docker rm -f <container_name>
```

**List all images:**
```cmd
docker images
```

**Remove an image:**
```cmd
docker rmi <image_name>
```

**Execute a command inside a running container:**
```cmd
docker exec -it <container_name> <command>
```

**Example - Access MongoDB shell (without authentication):**
```cmd
docker exec -it mongodb_server mongosh
```

**Example - Access MongoDB shell (with authentication):**
```cmd
docker exec -it mongodb_server mongosh -u salah -p salah --authenticationDatabase admin
```

**Connect a running container to a network:**
```cmd
docker network connect myapp-network <container_name>
```

**Disconnect a container from a network:**
```cmd
docker network disconnect myapp-network <container_name>
```

**Inspect a network (see connected containers):**
```cmd
docker network inspect myapp-network
```

---

## Troubleshooting

**Check if containers are on the same network:**
```cmd
docker network inspect myapp-network
```

**Check container logs for errors:**
```cmd
docker logs backend
docker logs frontend
docker logs mongodb_server
```

**Test backend connectivity from frontend container:**
```cmd
docker exec -it frontend ping backend
```

**If backend container is not reachable, reconnect it to network:**
```cmd
docker network connect myapp-network backend
```

**If you need to rebuild everything:**
1. Stop and remove all containers
2. Remove images (optional)
3. Rebuild images
4. Run containers again with network

---

## Clean Up Everything

**Stop all containers:**
```cmd
docker stop mongodb_server backend frontend
```

**Remove all containers:**
```cmd
docker rm mongodb_server backend frontend
```

**Remove the network:**
```cmd
docker network rm myapp-network
```

**Remove all images:**
```cmd
docker rmi mongo:latest my-backend-server my-frontend-client
```
