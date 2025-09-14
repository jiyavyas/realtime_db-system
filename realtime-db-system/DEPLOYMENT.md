# Deployment Guide

This guide covers deploying the Real-time Database Change Notification System to various platforms.

## 🚀 Vercel Deployment (Recommended)

### Prerequisites
- Vercel account
- GitHub repository (optional but recommended)

### Steps

1. **Prepare for deployment**
   \`\`\`bash
   # Ensure all dependencies are in package.json
   npm install
   
   # Build the project locally to test
   npm run build
   \`\`\`

2. **Deploy to Vercel**
   
   **Option A: Using Vercel CLI**
   \`\`\`bash
   npm i -g vercel
   vercel login
   vercel --prod
   \`\`\`
   
   **Option B: Using GitHub Integration**
   - Push code to GitHub repository
   - Connect repository to Vercel
   - Deploy automatically on push

3. **Configure Environment Variables**
   
   In Vercel dashboard, add these environment variables:
   \`\`\`
   NODE_ENV=production
   NEXT_PUBLIC_WS_URL=wss://your-domain.vercel.app
   \`\`\`

### Important Notes for Vercel

- **WebSocket Limitations**: Vercel doesn't support persistent WebSocket connections
- **Alternative**: Use Vercel's Edge Functions with Server-Sent Events (SSE)
- **Database**: Consider using Vercel Postgres or external database

## 🐳 Docker Deployment

### Dockerfile

\`\`\`dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Expose ports
EXPOSE 3000 8080

# Start the application
CMD ["npm", "start"]
\`\`\`

### Docker Compose

\`\`\`yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
      - "8080:8080"
    volumes:
      - ./data:/app/data
    environment:
      - NODE_ENV=production
    restart: unless-stopped
\`\`\`

### Deploy with Docker

\`\`\`bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
\`\`\`

## ☁️ AWS Deployment

### Using AWS App Runner

1. **Create App Runner service**
   - Source: GitHub repository
   - Runtime: Node.js 18
   - Build command: `npm run build`
   - Start command: `npm start`

2. **Configure environment variables**
   \`\`\`
   NODE_ENV=production
   PORT=3000
   \`\`\`

3. **WebSocket considerations**
   - Use Application Load Balancer for WebSocket support
   - Enable sticky sessions

### Using AWS ECS

1. **Create task definition**
2. **Configure service with load balancer**
3. **Set up auto-scaling**

## 🌐 Traditional VPS Deployment

### Prerequisites
- Ubuntu/CentOS server
- Node.js 18+
- PM2 process manager
- Nginx (optional, for reverse proxy)

### Steps

1. **Server setup**
   \`\`\`bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install PM2
   sudo npm install -g pm2
   \`\`\`

2. **Deploy application**
   \`\`\`bash
   # Clone repository
   git clone <your-repo-url>
   cd realtime-db-system
   
   # Install dependencies
   npm ci --production
   
   # Build application
   npm run build
   
   # Start with PM2
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   \`\`\`

3. **PM2 Configuration** (`ecosystem.config.js`)
   \`\`\`javascript
   module.exports = {
     apps: [{
       name: 'realtime-db-system',
       script: 'npm',
       args: 'start',
       instances: 1,
       autorestart: true,
       watch: false,
       max_memory_restart: '1G',
       env: {
         NODE_ENV: 'production',
         PORT: 3000
       }
     }]
   }
   \`\`\`

4. **Nginx Configuration** (optional)
   \`\`\`nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
       
       location /ws {
           proxy_pass http://localhost:8080;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection "upgrade";
           proxy_set_header Host $host;
       }
   }
   \`\`\`

## 🔧 Production Considerations

### Environment Variables

\`\`\`bash
# Required
NODE_ENV=production
PORT=3000

# Optional
WS_PORT=8080
DATA_DIR=/app/data
LOG_LEVEL=info
\`\`\`

### Security

1. **Enable HTTPS**
   - Use Let's Encrypt for free SSL certificates
   - Configure secure WebSocket (WSS)

2. **Firewall Configuration**
   \`\`\`bash
   # Allow HTTP/HTTPS
   sudo ufw allow 80
   sudo ufw allow 443
   
   # Allow WebSocket port (if not behind proxy)
   sudo ufw allow 8080
   \`\`\`

3. **Rate Limiting**
   - Implement rate limiting for API endpoints
   - Use nginx rate limiting or application-level limits

### Monitoring

1. **Application Monitoring**
   \`\`\`bash
   # PM2 monitoring
   pm2 monit
   
   # View logs
   pm2 logs
   \`\`\`

2. **Health Checks**
   - Implement health check endpoint
   - Monitor WebSocket connection count
   - Set up alerts for failures

### Backup Strategy

1. **Data Backup**
   \`\`\`bash
   # Backup data directory
   tar -czf backup-$(date +%Y%m%d).tar.gz data/
   
   # Automated backup script
   #!/bin/bash
   BACKUP_DIR="/backups"
   DATE=$(date +%Y%m%d_%H%M%S)
   tar -czf "$BACKUP_DIR/realtime-db-$DATE.tar.gz" /app/data/
   find "$BACKUP_DIR" -name "realtime-db-*.tar.gz" -mtime +7 -delete
   \`\`\`

2. **Database Migration**
   - Plan migration to persistent database
   - Implement data export/import utilities

### Performance Optimization

1. **Caching**
   - Implement Redis for session storage
   - Cache frequently accessed data

2. **Load Balancing**
   - Use multiple instances with load balancer
   - Implement sticky sessions for WebSocket

3. **Database Optimization**
   - Migrate to PostgreSQL/MySQL for production
   - Implement connection pooling
   - Add database indexes

## 🔍 Troubleshooting Deployment

### Common Issues

1. **Port conflicts**
   \`\`\`bash
   # Check port usage
   sudo netstat -tlnp | grep :3000
   
   # Kill process using port
   sudo kill -9 <PID>
   \`\`\`

2. **Permission issues**
   \`\`\`bash
   # Fix file permissions
   sudo chown -R $USER:$USER /app
   chmod -R 755 /app
   \`\`\`

3. **Memory issues**
   \`\`\`bash
   # Check memory usage
   free -h
   
   # Increase swap if needed
   sudo fallocate -l 2G /swapfile
   sudo chmod 600 /swapfile
   sudo mkswap /swapfile
   sudo swapon /swapfile
   \`\`\`

### Logs and Debugging

\`\`\`bash
# Application logs
pm2 logs realtime-db-system

# System logs
sudo journalctl -u nginx
sudo tail -f /var/log/nginx/error.log

# Check service status
pm2 status
sudo systemctl status nginx
