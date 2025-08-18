# RegenPro.ai Administrator Guide
## System Administration, Monitoring, and Deployment

### Table of Contents
1. [System Architecture](#system-architecture)
2. [Deployment Guide](#deployment-guide)
3. [Performance Monitoring](#performance-monitoring)
4. [Database Management](#database-management)
5. [Security & Compliance](#security--compliance)
6. [Backup & Recovery](#backup--recovery)
7. [Troubleshooting](#troubleshooting)
8. [Scaling & Optimization](#scaling--optimization)

---

## System Architecture

### Technology Stack
- **Frontend**: React 18 with modern hooks, TailwindCSS
- **Backend**: FastAPI (Python) with async/await
- **Database**: MongoDB with AsyncIOMotorClient
- **AI Engine**: Emergent Integrations (GPT-5)
- **File Processing**: Multi-format support (DICOM, PDF, images)
- **Caching**: In-memory LRU cache with TTL
- **Monitoring**: Custom performance tracking with psutil

### Service Components
```
RegenPro.ai Platform
├── Frontend (React) - Port 3000
│   ├── User Interface
│   ├── File Upload Handling
│   ├── Real-time Analysis Display
│   └── PDF/Text Export
├── Backend (FastAPI) - Port 8001
│   ├── API Endpoints
│   ├── AI Integration
│   ├── File Processing
│   ├── Caching Layer
│   └── Performance Monitoring
└── Database (MongoDB)
    ├── Patient Records
    ├── Protocol Storage
    ├── Analysis Results
    └── Audit Logs
```

### Performance Features
- **Connection Pooling**: 20 max connections, 5 minimum
- **Caching System**: Three-tier cache (protocols, patients, analysis)
- **Retry Logic**: Exponential backoff for failed operations
- **Circuit Breakers**: Automatic failure recovery
- **Real-time Monitoring**: Performance metrics and health checks

---

## Deployment Guide

### Prerequisites
- Docker and Docker Compose
- MongoDB instance
- Emergent LLM API key
- SSL certificates (for production)
- Domain name configured

### Environment Setup

#### Backend Configuration (.env)
```bash
# Database
MONGO_URL=mongodb://localhost:27017
DB_NAME=regenpro_production

# AI Integration
EMERGENT_LLM_KEY=your_emergent_key_here
OPENAI_API_KEY=backup_openai_key  # Fallback option

# Security
JWT_SECRET_KEY=your_jwt_secret_here
API_TOKEN_SECRET=your_api_secret_here

# Performance
CACHE_TTL_SECONDS=600
MAX_FILE_SIZE_MB=50
WORKER_PROCESSES=4
```

#### Frontend Configuration (.env)
```bash
REACT_APP_BACKEND_URL=https://api.regenpro.ai
REACT_APP_VERSION=1.0.0
REACT_APP_ENVIRONMENT=production
```

### Deployment Commands
```bash
# Clone repository
git clone https://github.com/your-org/regenpro-ai.git
cd regenpro-ai

# Install backend dependencies
cd backend
pip install -r requirements.txt

# Install frontend dependencies
cd ../frontend
yarn install

# Build production frontend
yarn build

# Start services
sudo supervisorctl start all
```

### Service Management
```bash
# Check service status
sudo supervisorctl status

# Restart services
sudo supervisorctl restart backend
sudo supervisorctl restart frontend
sudo supervisorctl restart all

# View logs
tail -f /var/log/supervisor/backend.out.log
tail -f /var/log/supervisor/frontend.out.log
```

---

## Performance Monitoring

### Health Check Endpoints

#### System Health
```bash
# Basic health check
curl https://api.regenpro.ai/health

# Expected response:
{
  "status": "healthy",
  "timestamp": "2025-03-15T10:30:00",
  "version": "RegenPro.ai-v1.0",
  "services": {
    "database": "healthy",
    "llm": "healthy",
    "file_processor": "healthy"
  },
  "performance": {
    "avg_response_time": 0.150,
    "total_requests": 1247,
    "error_rate": 0.2
  }
}
```

#### Performance Metrics
```bash
# Detailed performance data
curl https://api.regenpro.ai/performance

# Response includes:
- Request timing statistics
- Cache hit rates and sizes
- Memory and CPU usage
- System resource utilization
- Error counts by endpoint
```

### Monitoring Dashboard Setup

#### Key Metrics to Track
1. **Response Times**: Target <200ms for API calls
2. **Error Rates**: Keep below 1% for production
3. **Cache Hit Rates**: Target >80% for frequently accessed data
4. **Memory Usage**: Monitor for memory leaks
5. **Database Performance**: Query times and connection counts

#### Alert Thresholds
- **Critical**: Response time >2 seconds, Error rate >5%
- **Warning**: Response time >500ms, Error rate >2%
- **Info**: Cache hit rate <70%, Memory usage >80%

### Performance Optimization

#### Backend Optimizations
```python
# Connection pooling configuration
client = AsyncIOMotorClient(
    mongo_url,
    maxPoolSize=20,      # Increase for high load
    minPoolSize=5,       # Maintain minimum connections
    maxIdleTimeMS=30000, # Close idle connections
    retryWrites=True,    # Enable retry writes
    retryReads=True      # Enable retry reads
)

# Cache configuration
protocol_cache = PerformanceCache(max_size=500, ttl_seconds=600)
patient_cache = PerformanceCache(max_size=1000, ttl_seconds=300)
analysis_cache = PerformanceCache(max_size=200, ttl_seconds=900)
```

#### Frontend Optimizations
- Code splitting for faster loading
- Image optimization and lazy loading
- Service worker for offline capability
- CDN for static assets

---

## Database Management

### MongoDB Administration

#### Database Structure
```javascript
// Collections
regenpro_production.patients         // Patient records
regenpro_production.protocols        // Generated protocols
regenpro_production.patient_analyses // AI analysis results
regenpro_production.audit_log        // System audit trail
regenpro_production.file_metadata    // Uploaded file information
```

#### Indexing Strategy
```javascript
// Performance indexes
db.patients.createIndex({"patient_id": 1, "practitioner_id": 1})
db.protocols.createIndex({"patient_id": 1, "school_of_thought": 1})
db.patient_analyses.createIndex({"patient_id": 1, "timestamp": -1})
db.audit_log.createIndex({"timestamp": -1})

// Text search indexes
db.patients.createIndex({"$**": "text"})
db.protocols.createIndex({"ai_reasoning": "text"})
```

#### Database Maintenance
```bash
# Regular maintenance tasks
mongodump --db regenpro_production --out /backups/$(date +%Y%m%d)
mongo regenpro_production --eval "db.runCommand({compact: 'audit_log'})"
mongo regenpro_production --eval "db.stats()"

# Index optimization
mongo regenpro_production --eval "db.patients.reIndex()"
mongo regenpro_production --eval "db.protocols.reIndex()"
```

### Data Retention Policies
- **Patient Data**: Retained per HIPAA requirements (6+ years)
- **Analysis Results**: Retained for 2 years
- **Audit Logs**: Retained for 7 years
- **System Logs**: Retained for 90 days
- **Cache Data**: TTL-based automatic cleanup

---

## Security & Compliance

### HIPAA Compliance Features
- **Encryption at Rest**: AES-256 for database storage
- **Encryption in Transit**: TLS 1.3 for all communications
- **Access Logging**: Complete audit trail of data access
- **Data Anonymization**: PHI handling with proper controls
- **Backup Encryption**: Encrypted backups with key rotation

### Security Measures

#### Authentication & Authorization
```python
# JWT token implementation
security = HTTPBearer()
JWT_ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# Role-based access control
PRACTITIONER_PERMISSIONS = ["read:patients", "write:patients", "generate:protocols"]
ADMIN_PERMISSIONS = ["read:all", "write:all", "admin:system"]
```

#### Data Protection
- Input validation and sanitization
- SQL injection prevention
- XSS protection headers
- Rate limiting for API endpoints
- File upload security scanning

#### Security Headers
```nginx
# Nginx security configuration
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```

### Compliance Monitoring
- **Access Audit**: Log all data access attempts
- **Data Integrity**: Checksums and validation
- **Incident Response**: Automated alerts for security events
- **Regular Assessment**: Monthly security reviews

---

## Backup & Recovery

### Backup Strategy

#### Database Backups
```bash
# Daily incremental backups
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/mongodb"

# Create backup
mongodump --db regenpro_production --gzip --out $BACKUP_DIR/$DATE

# Compress and encrypt
tar -czf $BACKUP_DIR/regenpro_$DATE.tar.gz $BACKUP_DIR/$DATE
openssl enc -aes-256-cbc -salt -in $BACKUP_DIR/regenpro_$DATE.tar.gz -out $BACKUP_DIR/regenpro_$DATE.enc -k $BACKUP_PASSWORD

# Clean up old backups (keep 30 days)
find $BACKUP_DIR -name "*.enc" -mtime +30 -delete
```

#### Application Backups
```bash
# Code and configuration backup
rsync -avz --exclude 'node_modules' --exclude '.git' /app/ /backups/application/
```

### Recovery Procedures

#### Database Recovery
```bash
# Restore from backup
mongorestore --db regenpro_production --gzip /backups/mongodb/latest/regenpro_production/

# Verify data integrity
mongo regenpro_production --eval "db.patients.count()"
mongo regenpro_production --eval "db.protocols.count()"
```

#### Application Recovery
```bash
# Restore application files
rsync -avz /backups/application/latest/ /app/

# Restart services
sudo supervisorctl restart all

# Verify functionality
curl -f https://api.regenpro.ai/health
```

### Disaster Recovery
- **RTO (Recovery Time Objective)**: 4 hours
- **RPO (Recovery Point Objective)**: 1 hour
- **Hot Standby**: Secondary environment ready
- **Geographic Distribution**: Backups in multiple regions

---

## Troubleshooting

### Common Issues

#### Backend Issues
```bash
# Service won't start
sudo supervisorctl status backend
tail -n 100 /var/log/supervisor/backend.err.log

# Database connection issues
mongo regenpro_production --eval "db.adminCommand('ping')"

# Performance issues
curl https://api.regenpro.ai/performance
top -p $(pgrep -f uvicorn)
```

#### Frontend Issues
```bash
# Build failures
cd /app/frontend
yarn install --frozen-lockfile
yarn build

# Runtime errors
tail -n 100 /var/log/supervisor/frontend.err.log
```

### Log Analysis

#### Log Locations
```bash
# Application logs
/var/log/supervisor/backend.out.log    # Backend application logs
/var/log/supervisor/backend.err.log    # Backend error logs
/var/log/supervisor/frontend.out.log   # Frontend build logs
/var/log/supervisor/frontend.err.log   # Frontend error logs

# System logs
/var/log/nginx/access.log              # Web server access
/var/log/nginx/error.log               # Web server errors
/var/log/mongodb/mongod.log            # Database logs
```

#### Log Monitoring Commands
```bash
# Real-time monitoring
tail -f /var/log/supervisor/backend.out.log | grep ERROR
journalctl -u nginx -f

# Error analysis
grep -i error /var/log/supervisor/backend.err.log | tail -20
awk '/ERROR/ {print $0}' /var/log/supervisor/backend.out.log
```

### Performance Debugging

#### Memory Issues
```bash
# Check memory usage
free -h
ps aux --sort=-%mem | head -10

# MongoDB memory usage
mongo --eval "db.serverStatus().mem"
```

#### CPU Issues
```bash
# Check CPU usage
top -n 1
iostat -x 1 5

# Process-specific CPU usage
pidstat -p $(pgrep -f uvicorn) 1 5
```

---

## Scaling & Optimization

### Horizontal Scaling

#### Load Balancer Configuration
```nginx
upstream regenpro_backend {
    server backend1:8001 weight=3;
    server backend2:8001 weight=3;
    server backend3:8001 weight=2;
    
    # Health checks
    keepalive 32;
}

server {
    location /api/ {
        proxy_pass http://regenpro_backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### Database Scaling
```javascript
// MongoDB replica set configuration
rs.initiate({
    _id: "regenpro_rs",
    members: [
        {_id: 0, host: "mongo1:27017"},
        {_id: 1, host: "mongo2:27017"},
        {_id: 2, host: "mongo3:27017"}
    ]
})
```

### Vertical Scaling
- **CPU**: Increase worker processes
- **Memory**: Expand cache sizes
- **Storage**: Use SSD for better I/O
- **Network**: Optimize connection pooling

### Auto-scaling Triggers
- **CPU > 70%** for 5 minutes → Scale up
- **Memory > 80%** for 5 minutes → Scale up
- **Response time > 1s** for 10 minutes → Scale up
- **Load < 30%** for 30 minutes → Scale down

---

## Maintenance Schedule

### Daily Tasks
- Monitor system health endpoints
- Check error logs for anomalies
- Verify backup completion
- Review performance metrics

### Weekly Tasks
- Database maintenance and optimization
- Security log review
- Performance trend analysis
- Capacity planning review

### Monthly Tasks
- Security vulnerability assessment
- Database index optimization
- Backup restoration testing
- Documentation updates

### Quarterly Tasks
- Full system performance review
- Disaster recovery testing
- Security compliance audit
- Technology stack updates

---

*Administrator Guide v1.0 - Last updated: March 2025*
*For technical support: admin@regenpro.ai*