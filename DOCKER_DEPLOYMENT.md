# 🐳 Docker Deployment Guide

## Prerequisites

- Docker installed ([Download Docker](https://www.docker.com/products/docker-desktop))
- Docker Compose installed (included with Docker Desktop)

## Quick Start

### 1. Set Environment Variables

Your `.env.local` file should already exist with your API key:
```env
GOOGLE_GEMINI_API_KEY=AIzaSyAm2g6xgI782FLoaWXbT6sqy5_gTC31V7w
```

If it doesn't exist, copy from the example:
```bash
cp .env.example .env.local
```

Then edit `.env.local` with your actual API key.

### 2. Build the Docker Image

```bash
docker-compose build
```

### 3. Run the Container

```bash
docker-compose up -d
```

The app will be available at: **http://localhost:3000**

### 4. View Logs

```bash
docker-compose logs -f
```

### 5. Stop the Container

```bash
docker-compose down
```

## Manual Docker Commands (without docker-compose)

### Build the image:
```bash
docker build -t debug-master:latest .
```

### Run the container:
```bash
docker run -d \
  --name debug-master \
  -p 3000:3000 \
  -e GOOGLE_GEMINI_API_KEY=your_api_key_here \
  debug-master:latest
```

### View logs:
```bash
docker logs -f debug-master
```

### Stop and remove:
```bash
docker stop debug-master
docker rm debug-master
```

## Deploy to Cloud Platforms

### 🌊 Deploy to Render.com (Free)

1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com/)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Environment**: Docker
   - **Dockerfile Path**: Dockerfile
   - **Port**: 3000
   - Add environment variable: `GOOGLE_GEMINI_API_KEY`
6. Click "Create Web Service"

### 🚀 Deploy to Railway.app (Free $5/month)

1. Push your code to GitHub
2. Go to [Railway Dashboard](https://railway.app/dashboard)
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects Dockerfile
6. Add environment variable: `GOOGLE_GEMINI_API_KEY`
7. Click "Deploy"

### ☁️ Deploy to Fly.io (Free tier)

1. Install Fly CLI:
```bash
curl -L https://fly.io/install.sh | sh
```

2. Login and initialize:
```bash
fly auth login
fly launch
```

3. Set environment variable:
```bash
fly secrets set GOOGLE_GEMINI_API_KEY=your_key_here
```

4. Deploy:
```bash
fly deploy
```

### 🐳 Deploy to DigitalOcean App Platform

1. Go to [DigitalOcean Apps](https://cloud.digitalocean.com/apps)
2. Click "Create App"
3. Connect your GitHub repository
4. Select "Dockerfile" as build method
5. Set port to 3000
6. Add environment variable: `GOOGLE_GEMINI_API_KEY`
7. Click "Create Resources"

## Production Considerations

### ✅ Before Deploying:

1. **Firebase Setup**:
   - Ensure Firestore rules are deployed
   - Add your domain to Firebase Auth authorized domains
   - Create first admin user via Firebase Console

2. **Update Firebase Auth Domain**:
   Go to Firebase Console → Authentication → Settings → Authorized domains
   Add: `your-domain.com`

3. **Environment Variables**:
   Make sure `GOOGLE_GEMINI_API_KEY` is set in your deployment platform

4. **Port Configuration**:
   Most platforms auto-detect port 3000, but some require PORT environment variable

### 🔒 Security Checklist:

- ✅ `.env.local` is in `.gitignore`
- ✅ Firestore security rules are production-ready
- ✅ Docker runs as non-root user
- ✅ API keys are stored as environment variables

## Troubleshooting

### Container won't start:
```bash
docker-compose logs
```

### Check container status:
```bash
docker-compose ps
```

### Rebuild after code changes:
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Access container shell:
```bash
docker exec -it debug-master-app sh
```

## Image Optimization

Current image size: ~200-300MB (optimized with multi-stage build)

### Build for specific platform:
```bash
docker buildx build --platform linux/amd64 -t debug-master:latest .
```

## Health Check

The container includes a health check that runs every 30 seconds:
```bash
docker inspect --format='{{.State.Health.Status}}' debug-master-app
```

## Docker Hub (Optional)

### Tag and push to Docker Hub:
```bash
docker tag debug-master:latest yourusername/debug-master:latest
docker push yourusername/debug-master:latest
```

### Pull and run from Docker Hub:
```bash
docker pull yourusername/debug-master:latest
docker run -d -p 3000:3000 -e GOOGLE_GEMINI_API_KEY=your_key yourusername/debug-master:latest
```

---

**🎉 Your Debug Master hackathon app is now containerized and ready for deployment!**
