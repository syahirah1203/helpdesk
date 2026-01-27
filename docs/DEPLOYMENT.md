# 🚀 Deployment Guide - Helpdesk POLIMAS

Complete deployment guide for production backend setup and mobile app deployment.

## Table of Contents
- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Backend Deployment](#backend-deployment)
- [Database Setup](#database-setup)
- [Mobile App Deployment](#mobile-app-deployment)
- [Environment Configuration](#environment-configuration)
- [Security Setup](#security-setup)
- [Monitoring & Maintenance](#monitoring--maintenance)
- [Troubleshooting](#troubleshooting)

---

## Overview

This guide covers the deployment of:
1. Production backend API (replacing MockAPI)
2. Database setup and migration
3. Mobile app build and distribution
4. Environment configuration
5. Security best practices

### Deployment Architecture

```
┌─────────────────┐
│  Mobile App     │
│  (React Native) │
└────────┬────────┘
         │
         │ HTTPS
         ▼
┌─────────────────┐
│  Load Balancer  │
│  (Nginx/HAProxy)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐      ┌──────────────┐
│  Backend API    │─────▶│   Database   │
│  (Node.js/PHP)  │      │ (PostgreSQL) │
└─────────────────┘      └──────────────┘
```

---

## Prerequisites

### Development Tools
- Node.js 18+ or PHP 8+
- npm/yarn or Composer
- Git
- PostgreSQL 14+ or MySQL 8+
- Docker (optional)

### Server Requirements
- **OS:** Ubuntu 22.04 LTS or similar
- **RAM:** Minimum 2GB, Recommended 4GB+
- **Storage:** 20GB+ SSD
- **CPU:** 2+ cores
- **Network:** Stable internet connection

### Domain & SSL
- Domain name (e.g., api.polimas.edu.my)
- SSL certificate (Let's Encrypt recommended)

---

## Backend Deployment

### Option 1: Node.js + Express (Recommended)

#### 1.1 Install Node.js and Dependencies

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version

# Install PM2 for process management
sudo npm install -g pm2
```

#### 1.2 Create Backend Project

```bash
# Create project directory
mkdir -p /var/www/helpdesk-api
cd /var/www/helpdesk-api

# Initialize project
npm init -y

# Install dependencies
npm install express cors dotenv pg helmet express-rate-limit
npm install bcryptjs jsonwebtoken validator
npm install --save-dev nodemon
```

#### 1.3 Create Express Server

Create `server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true
}));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 100 // 100 requests per minute
});
app.use(limiter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes
app.use('/v1/complaints-ustm', require('./routes/complaints-ustm'));
app.use('/v1/complaints', require('./routes/complaints-ups'));
app.use('/v1/auth', require('./routes/auth'));

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
    code: 'SERVER_ERROR'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

#### 1.4 Create Database Connection

Create `config/database.js`:

```javascript
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

module.exports = pool;
```

#### 1.5 Create Routes

Create `routes/complaints-ustm.js`:

```javascript
const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { body, query, validationResult } = require('express-validator');

// Submit complaint
router.post('/', [
  body('ticketNumber').isLength({ min: 5, max: 5 }).withMessage('Invalid ticket number'),
  body('email').isEmail().withMessage('Invalid email'),
  body('name').notEmpty().withMessage('Name is required'),
  body('phone').notEmpty().withMessage('Phone is required'),
  body('department').equals('USTM').withMessage('Department must be USTM'),
  body('category').notEmpty().withMessage('Category is required'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: 'Validation Error',
      details: errors.array(),
      code: 'VALIDATION_ERROR'
    });
  }

  try {
    const {
      ticketNumber, email, name, phone, department,
      category, subcategory, unit, location, description,
      kategoriPengguna, status, dateSubmitted, lastUpdate
    } = req.body;

    const result = await pool.query(
      `INSERT INTO complaints_ustm 
       (ticket_number, email, name, phone, department, category, subcategory, 
        unit, location, description, kategori_pengguna, status, date_submitted, last_update)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
       RETURNING *`,
      [ticketNumber, email, name, phone, department, category, subcategory, 
       unit, location, description, kategoriPengguna, status || 'Diterima', 
       dateSubmitted || new Date(), lastUpdate || new Date()]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error submitting complaint:', error);
    res.status(500).json({
      error: 'Server Error',
      message: 'Failed to submit complaint',
      code: 'SERVER_ERROR'
    });
  }
});

// Get complaints by email
router.get('/', [
  query('email').isEmail().withMessage('Invalid email')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: 'Validation Error',
      details: errors.array(),
      code: 'VALIDATION_ERROR'
    });
  }

  try {
    const { email } = req.query;
    const result = await pool.query(
      'SELECT * FROM complaints_ustm WHERE email = $1 ORDER BY date_submitted DESC',
      [email]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching complaints:', error);
    res.status(500).json({
      error: 'Server Error',
      message: 'Failed to fetch complaints',
      code: 'SERVER_ERROR'
    });
  }
});

// Get complaint by ticket number
router.get('/:ticketNumber', [
  query('email').isEmail().withMessage('Invalid email')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      error: 'Validation Error',
      details: errors.array(),
      code: 'VALIDATION_ERROR'
    });
  }

  try {
    const { ticketNumber } = req.params;
    const { email } = req.query;

    const result = await pool.query(
      'SELECT * FROM complaints_ustm WHERE ticket_number = $1 AND email = $2',
      [ticketNumber, email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: 'Not Found',
        message: `Complaint with ticket number ${ticketNumber} not found`,
        code: 'COMPLAINT_NOT_FOUND'
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching complaint:', error);
    res.status(500).json({
      error: 'Server Error',
      message: 'Failed to fetch complaint',
      code: 'SERVER_ERROR'
    });
  }
});

module.exports = router;
```

#### 1.6 Create Environment File

Create `.env`:

```env
NODE_ENV=production
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=helpdesk_polimas
DB_USER=helpdesk_user
DB_PASSWORD=your_secure_password_here

# JWT
JWT_SECRET=your_jwt_secret_here_minimum_32_characters
JWT_EXPIRY=24h

# CORS
ALLOWED_ORIGINS=https://polimas.edu.my,https://app.polimas.edu.my

# Rate Limiting
RATE_LIMIT_WINDOW=60000
RATE_LIMIT_MAX=100
```

#### 1.7 Start with PM2

```bash
# Start the application
pm2 start server.js --name helpdesk-api

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup

# Monitor logs
pm2 logs helpdesk-api

# Useful PM2 commands
pm2 restart helpdesk-api  # Restart
pm2 stop helpdesk-api     # Stop
pm2 delete helpdesk-api   # Delete
pm2 monit                 # Monitor all processes
```

---

### Option 2: PHP + Laravel

#### 2.1 Install PHP and Dependencies

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install PHP 8.2
sudo apt install -y php8.2 php8.2-fpm php8.2-pgsql php8.2-mbstring \
  php8.2-xml php8.2-curl php8.2-zip php8.2-bcmath

# Install Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer

# Verify installation
php --version
composer --version
```

#### 2.2 Create Laravel Project

```bash
# Create project
cd /var/www
composer create-project laravel/laravel helpdesk-api
cd helpdesk-api

# Install additional packages
composer require tymon/jwt-auth
composer require spatie/laravel-cors
```

#### 2.3 Configure Database

Edit `.env`:

```env
APP_NAME="Helpdesk POLIMAS"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://api.polimas.edu.my

DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=helpdesk_polimas
DB_USERNAME=helpdesk_user
DB_PASSWORD=your_secure_password

JWT_SECRET=your_jwt_secret_here
```

#### 2.4 Create Migration

```bash
php artisan make:migration create_complaints_ustm_table

# Edit database/migrations/xxxx_create_complaints_ustm_table.php
# Then run:
php artisan migrate
```

#### 2.5 Create Controller

```bash
php artisan make:controller Api/ComplaintController

# Edit app/Http/Controllers/Api/ComplaintController.php
# Add your complaint logic
```

#### 2.6 Configure Nginx for Laravel

Create `/etc/nginx/sites-available/helpdesk-api`:

```nginx
server {
    listen 80;
    server_name api.polimas.edu.my;
    root /var/www/helpdesk-api/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

---

## Database Setup

### PostgreSQL Installation and Configuration

#### 1. Install PostgreSQL

```bash
# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Verify installation
sudo -u postgres psql --version
```

#### 2. Create Database and User

```bash
# Switch to postgres user
sudo -u postgres psql

# Create database
CREATE DATABASE helpdesk_polimas;

# Create user
CREATE USER helpdesk_user WITH ENCRYPTED PASSWORD 'your_secure_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE helpdesk_polimas TO helpdesk_user;

# Exit
\q
```

#### 3. Create Tables

```sql
-- Connect to database
\c helpdesk_polimas

-- Create complaints_ustm table
CREATE TABLE complaints_ustm (
    id SERIAL PRIMARY KEY,
    ticket_number VARCHAR(5) UNIQUE NOT NULL,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    department VARCHAR(10) NOT NULL,
    category VARCHAR(100) NOT NULL,
    subcategory VARCHAR(100),
    unit VARCHAR(50),
    location VARCHAR(255),
    description TEXT,
    kategori_pengguna VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Diterima',
    date_submitted TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_update TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create complaints_ups table (similar structure)
CREATE TABLE complaints_ups (
    id SERIAL PRIMARY KEY,
    ticket_number VARCHAR(5) UNIQUE NOT NULL,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    department VARCHAR(10) NOT NULL,
    category VARCHAR(100) NOT NULL,
    subcategory VARCHAR(100),
    unit VARCHAR(50),
    location VARCHAR(255),
    description TEXT,
    kategori_pengguna VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Diterima',
    date_submitted TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_update TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create users table (for authentication)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX idx_complaints_ustm_email ON complaints_ustm(email);
CREATE INDEX idx_complaints_ustm_ticket ON complaints_ustm(ticket_number);
CREATE INDEX idx_complaints_ustm_status ON complaints_ustm(status);
CREATE INDEX idx_complaints_ustm_date ON complaints_ustm(date_submitted);

CREATE INDEX idx_complaints_ups_email ON complaints_ups(email);
CREATE INDEX idx_complaints_ups_ticket ON complaints_ups(ticket_number);
CREATE INDEX idx_complaints_ups_status ON complaints_ups(status);
CREATE INDEX idx_complaints_ups_date ON complaints_ups(date_submitted);

CREATE INDEX idx_users_email ON users(email);
```

#### 4. Configure PostgreSQL for Remote Access (if needed)

Edit `/etc/postgresql/14/main/postgresql.conf`:

```conf
listen_addresses = 'localhost'  # Keep as localhost for security
```

Edit `/etc/postgresql/14/main/pg_hba.conf`:

```conf
# TYPE  DATABASE        USER            ADDRESS                 METHOD
local   all             all                                     peer
host    helpdesk_polimas helpdesk_user  127.0.0.1/32           md5
```

Restart PostgreSQL:

```bash
sudo systemctl restart postgresql
```

---

## Nginx & SSL Configuration

### 1. Install Nginx

```bash
sudo apt install -y nginx

# Start and enable Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### 2. Configure Nginx for API

Create `/etc/nginx/sites-available/helpdesk-api`:

```nginx
# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name api.polimas.edu.my;
    return 301 https://$server_name$request_uri;
}

# HTTPS configuration
server {
    listen 443 ssl http2;
    server_name api.polimas.edu.my;

    # SSL certificates (Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/api.polimas.edu.my/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.polimas.edu.my/privkey.pem;

    # SSL settings
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Logging
    access_log /var/log/nginx/helpdesk-api-access.log;
    error_log /var/log/nginx/helpdesk-api-error.log;

    # Proxy to Node.js application
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;
    limit_req zone=api_limit burst=20 nodelay;

    # Deny access to hidden files
    location ~ /\. {
        deny all;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/helpdesk-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 3. Install SSL Certificate with Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d api.polimas.edu.my

# Test auto-renewal
sudo certbot renew --dry-run
```

---

## Mobile App Deployment

### Android Build

#### 1. Generate Signing Key

```bash
# Generate keystore
keytool -genkeypair -v -storetype PKCS12 -keystore helpdesk-polimas.keystore \
  -alias helpdesk-key -keyalg RSA -keysize 2048 -validity 10000

# Store securely! Never commit to Git
```

#### 2. Configure Gradle

Edit `android/app/build.gradle`:

```gradle
android {
    ...
    signingConfigs {
        release {
            if (project.hasProperty('HELPDESK_UPLOAD_STORE_FILE')) {
                storeFile file(HELPDESK_UPLOAD_STORE_FILE)
                storePassword HELPDESK_UPLOAD_STORE_PASSWORD
                keyAlias HELPDESK_UPLOAD_KEY_ALIAS
                keyPassword HELPDESK_UPLOAD_KEY_PASSWORD
            }
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            shrinkResources true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

Create `android/gradle.properties`:

```properties
HELPDESK_UPLOAD_STORE_FILE=helpdesk-polimas.keystore
HELPDESK_UPLOAD_KEY_ALIAS=helpdesk-key
HELPDESK_UPLOAD_STORE_PASSWORD=your_keystore_password
HELPDESK_UPLOAD_KEY_PASSWORD=your_key_password
```

#### 3. Build Release APK

```bash
cd android
./gradlew assembleRelease

# Output: android/app/build/outputs/apk/release/app-release.apk
```

#### 4. Build Release AAB (for Play Store)

```bash
cd android
./gradlew bundleRelease

# Output: android/app/build/outputs/bundle/release/app-release.aab
```

---

### iOS Build

#### 1. Configure Xcode

```bash
# Open workspace
cd ios
open HelpdeskPolimas.xcworkspace

# In Xcode:
# 1. Select project → Signing & Capabilities
# 2. Select your Team
# 3. Ensure Provisioning Profile is set
```

#### 2. Build for Archive

```bash
# Clean build
cd ios
xcodebuild clean

# Archive
xcodebuild archive \
  -workspace HelpdeskPolimas.xcworkspace \
  -scheme HelpdeskPolimas \
  -archivePath build/HelpdeskPolimas.xcarchive \
  -configuration Release

# Export IPA
xcodebuild -exportArchive \
  -archivePath build/HelpdeskPolimas.xcarchive \
  -exportPath build \
  -exportOptionsPlist exportOptions.plist
```

#### 3. Upload to App Store Connect

```bash
# Using Transporter app (recommended)
# Or use xcrun altool
xcrun altool --upload-app \
  --type ios \
  --file build/HelpdeskPolimas.ipa \
  --username "your-apple-id" \
  --password "app-specific-password"
```

---

## Environment Configuration

### Update API Base URL

Edit `config/api.js`:

```javascript
const API_CONFIG = {
  BASE_URL: __DEV__
    ? 'https://6970497f78fec16a63fd4971.mockapi.io'
    : 'https://api.polimas.edu.my/helpdesk/v1',
  TIMEOUT: 10000,
};

export default API_CONFIG;
```

### Environment Variables for Builds

Create `.env.production`:

```env
API_BASE_URL=https://api.polimas.edu.my/helpdesk/v1
APP_ENV=production
ENABLE_LOGGING=false
```

---

## Security Setup

### 1. Firewall Configuration

```bash
# Enable UFW
sudo ufw enable

# Allow SSH
sudo ufw allow 22/tcp

# Allow HTTP and HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Allow PostgreSQL (only from localhost)
sudo ufw allow from 127.0.0.1 to any port 5432

# Check status
sudo ufw status
```

### 2. Fail2Ban for Brute Force Protection

```bash
# Install Fail2Ban
sudo apt install -y fail2ban

# Configure
sudo cp /etc/fail2ban/jail.conf /etc/fail2ban/jail.local

# Edit /etc/fail2ban/jail.local
sudo nano /etc/fail2ban/jail.local

# Start service
sudo systemctl start fail2ban
sudo systemctl enable fail2ban
```

### 3. Database Backup

Create backup script `/usr/local/bin/backup-helpdesk-db.sh`:

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/helpdesk"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
DB_NAME="helpdesk_polimas"

mkdir -p $BACKUP_DIR

# Backup database
pg_dump -U helpdesk_user $DB_NAME | gzip > "$BACKUP_DIR/backup_$TIMESTAMP.sql.gz"

# Keep only last 30 days
find $BACKUP_DIR -type f -mtime +30 -delete

echo "Backup completed: backup_$TIMESTAMP.sql.gz"
```

Make executable and add to cron:

```bash
chmod +x /usr/local/bin/backup-helpdesk-db.sh

# Add to crontab (daily at 2 AM)
sudo crontab -e
0 2 * * * /usr/local/bin/backup-helpdesk-db.sh
```

---

## Monitoring & Maintenance

### 1. Application Monitoring

Install monitoring tools:

```bash
# PM2 monitoring
pm2 install pm2-logrotate

# Set log rotation
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 10
```

### 2. Server Monitoring

Create monitoring script `/usr/local/bin/monitor-helpdesk.sh`:

```bash
#!/bin/bash
# Check if API is responding
response=$(curl -s -o /dev/null -w "%{http_code}" https://api.polimas.edu.my/health)

if [ "$response" != "200" ]; then
    echo "API is down! Status: $response"
    # Send alert (configure email/SMS)
    systemctl restart helpdesk-api
fi
```

Add to cron (every 5 minutes):

```bash
*/5 * * * * /usr/local/bin/monitor-helpdesk.sh
```

### 3. Log Management

Configure log rotation for Nginx:

```bash
# Already configured at /etc/logrotate.d/nginx
# Verify with:
sudo logrotate -d /etc/logrotate.d/nginx
```

---

## Troubleshooting

### Common Issues

#### 1. Database Connection Error

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check connection
psql -U helpdesk_user -d helpdesk_polimas -h localhost

# View logs
sudo tail -f /var/log/postgresql/postgresql-14-main.log
```

#### 2. API Not Responding

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs helpdesk-api

# Restart application
pm2 restart helpdesk-api
```

#### 3. Nginx Error

```bash
# Check Nginx status
sudo systemctl status nginx

# Test configuration
sudo nginx -t

# View error logs
sudo tail -f /var/log/nginx/helpdesk-api-error.log
```

#### 4. SSL Certificate Issues

```bash
# Check certificate
sudo certbot certificates

# Renew certificate
sudo certbot renew

# Force renewal
sudo certbot renew --force-renewal
```

#### 5. High Memory Usage

```bash
# Check memory
free -h

# Check PM2 processes
pm2 monit

# Restart if needed
pm2 restart all
```

---

## Rollback Plan

### Backend Rollback

```bash
# Stop current version
pm2 stop helpdesk-api

# Restore from backup
cd /var/www
mv helpdesk-api helpdesk-api-broken
git clone <repository> helpdesk-api
cd helpdesk-api
npm install

# Restore database
gunzip < /var/backups/helpdesk/backup_TIMESTAMP.sql.gz | psql -U helpdesk_user helpdesk_polimas

# Start application
pm2 start server.js --name helpdesk-api
```

### Mobile App Rollback

- **Android:** Upload previous APK version to Play Store
- **iOS:** Submit previous build from App Store Connect

---

## Post-Deployment Checklist

- [ ] API health check responds correctly
- [ ] Database connections working
- [ ] SSL certificate valid and auto-renewal configured
- [ ] Firewall rules configured
- [ ] Backups running automatically
- [ ] Monitoring alerts configured
- [ ] Mobile apps updated with production API URL
- [ ] Rate limiting working correctly
- [ ] Error logging functioning
- [ ] Load testing completed
- [ ] Security audit performed
- [ ] Documentation updated

---

## Support Contacts

For deployment issues:
- **General:** helpdesk@polimas.edu.my

---

**Document Version:** 1.0  
**Last Updated:** January 27, 2026  
**Author:** Helpdesk POLIMAS DevOps Team