# Docker Setup Guide

This project is configured to run with Docker and Docker Compose.

## Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop)
- [Docker Compose](https://docs.docker.com/compose/install/)

## Quick Start

### 1. Setup Environment Variables

Create a `.env` file in the root directory with your configuration:

```bash
cp .env.example .env
```

Edit `.env` and update values as needed:
- `MONGO_ROOT_USER`: MongoDB admin username
- `MONGO_ROOT_PASSWORD`: MongoDB admin password
- `JWT_SECRET`: Your JWT secret key (change in production)
- `NODE_ENV`: Environment (development/production)

### 2. Build and Start Services

```bash
# Build images and start all services
docker-compose up --build

# Or run in detached mode (background)
docker-compose up -d --build

# View logs
docker-compose logs -f
```

This will start:
- **MongoDB** on `http://localhost:27017`
- **Backend** on `http://localhost:5000`
- **Frontend** on `http://localhost:3000`

## Common Commands

### Start services
```bash
docker-compose up
```

### Start in background
```bash
docker-compose up -d
```

### Stop services
```bash
docker-compose down
```

### Stop services and remove volumes
```bash
docker-compose down -v
```

### View logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

### Rebuild after code changes
```bash
docker-compose up --build
```

### Access services

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **MongoDB**: mongodb://admin:password@localhost:27017

### Database Access

Connect to MongoDB using MongoDB Compass or CLI:

```bash
mongosh --authenticationDatabase admin -u admin -p password
```

## Development Notes

- **Hot Reload**: Both backend and frontend services have volumes mounted for hot reloading
- **Backend**: Uses `npm run dev` (nodemon) for development
- **Frontend**: React automatically reloads on code changes
- **Database**: MongoDB data is persisted in a Docker volume

## Production Deployment

For production, update `.env`:
```bash
NODE_ENV=production
JWT_SECRET=your-very-secure-secret-key
MONGO_ROOT_PASSWORD=your-very-secure-password
```

Then build:
```bash
docker-compose -f docker-compose.yml up -d --build
```

## Troubleshooting

### Services won't start
```bash
# Check logs
docker-compose logs

# Rebuild everything
docker-compose down -v
docker-compose up --build
```

### Port already in use
- Change ports in `docker-compose.yml` or kill the process using the port
- On Windows: `netstat -ano | findstr :PORT` and `taskkill /PID <PID> /F`

### MongoDB connection issues
- Verify MongoDB is healthy: `docker-compose ps`
- Check credentials in `.env` match `docker-compose.yml`
- Wait for MongoDB to be ready (it has a health check)

## Network

All services are connected through a `avidus-network` bridge network for inter-service communication.
