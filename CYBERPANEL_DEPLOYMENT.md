# Auto Influencer - CyberPanel Deployment Guide

This guide is specifically for deploying Auto Influencer on a CyberPanel-managed server where you already have autoinfluencer.app set up as a website.

## Prerequisites

- CyberPanel installed and running
- autoinfluencer.app website already created in CyberPanel
- SSH access to your server
- Node.js 22.x installed
- MySQL database access

## Step 1: Install Node.js 22.x (if not already installed)

```bash
# SSH into your server
ssh root@your-server-ip

# Install Node.js 22.x
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

# Install pnpm globally
npm install -g pnpm

# Install PM2 for process management
npm install -g pm2

# Verify installations
node --version  # Should show v22.x.x
pnpm --version
pm2 --version
```

## Step 2: Setup MySQL Database

```bash
# Access MySQL (CyberPanel usually has phpMyAdmin)
# Or use command line:
mysql -u root -p

# Create database and user
CREATE DATABASE auto_influencer;
CREATE USER 'autoinfluencer'@'localhost' IDENTIFIED BY 'YOUR_SECURE_PASSWORD';
GRANT ALL PRIVILEGES ON auto_influencer.* TO 'autoinfluencer'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

**Alternative**: Use CyberPanel's Database Manager:
1. Go to CyberPanel → Databases → Create Database
2. Database Name: `auto_influencer`
3. Create a database user with full privileges

## Step 3: Navigate to Your Website Directory

```bash
# CyberPanel websites are typically in:
cd /home/autoinfluencer.app/public_html

# Backup any existing files
mkdir -p ../backup
mv * ../backup/ 2>/dev/null || true

# Clone the repository
git clone https://github.com/VanceGC/auto-influencer.git .

# If the above doesn't work (directory not empty), use:
# git clone https://github.com/VanceGC/auto-influencer.git temp
# mv temp/* .
# mv temp/.* . 2>/dev/null || true
# rm -rf temp
```

## Step 4: Install Dependencies

```bash
# Make sure you're in the website directory
cd /home/autoinfluencer.app/public_html

# Install all dependencies
pnpm install
```

## Step 5: Configure Environment Variables

```bash
# Create .env file
nano .env
```

Add the following (replace with your actual values):

```env
# Database Configuration
DATABASE_URL=mysql://autoinfluencer:YOUR_SECURE_PASSWORD@localhost:3306/auto_influencer

# Security
JWT_SECRET=generate_a_random_32_character_string_here

# Stripe Payment Integration
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
VITE_STRIPE_STARTER_PRICE_ID=price_...
VITE_STRIPE_CREATOR_PRICE_ID=price_...
VITE_STRIPE_PRO_PRICE_ID=price_...

# Application URLs
VITE_APP_URL=https://autoinfluencer.app
VITE_APP_TITLE=Auto Influencer
VITE_APP_LOGO=/logo.png

# Manus OAuth (contact Manus support for these)
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://login.manus.im
VITE_APP_ID=your_manus_app_id
OWNER_OPEN_ID=your_manus_user_id
OWNER_NAME=Your Name

# Manus Built-in APIs
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=your_forge_api_key

# Optional: Social Media Integration
AYRSHARE_API_KEY=AYRSHR-...

# Optional: Analytics
VITE_ANALYTICS_ENDPOINT=your_analytics_endpoint
VITE_ANALYTICS_WEBSITE_ID=your_website_id
```

Save and exit (Ctrl+X, Y, Enter)

## Step 6: Setup Database Schema

```bash
# Push the database schema to MySQL
pnpm db:push
```

## Step 7: Build the Application

```bash
# Build for production
pnpm build
```

## Step 8: Start the Application with PM2

```bash
# Start the application
pm2 start npm --name "auto-influencer" -- start

# Save PM2 process list
pm2 save

# Setup PM2 to start on system boot
pm2 startup
# Copy and run the command it outputs

# Check status
pm2 status
pm2 logs auto-influencer
```

## Step 9: Configure CyberPanel Reverse Proxy

Since your Node.js app runs on port 3000, you need to configure CyberPanel to proxy requests to it.

### Option A: Using OpenLiteSpeed Rewrite Rules (Recommended)

1. Go to CyberPanel → Websites → List Websites
2. Click "Manage" for autoinfluencer.app
3. Click "Rewrite Rules"
4. Add the following rules:

```apache
RewriteEngine On
RewriteCond %{REQUEST_URI} !^/\.well-known/
RewriteRule ^(.*)$ http://127.0.0.1:3000/$1 [P,L]
```

5. Click "Save Rewrite Rules"
6. Restart OpenLiteSpeed: `systemctl restart lsws`

### Option B: Using Node.js App Manager (if available)

1. Go to CyberPanel → Websites → Node.js
2. Click "Create Application"
3. Select Domain: autoinfluencer.app
4. Application Path: /home/autoinfluencer.app/public_html
5. Application Port: 3000
6. Click "Create"

## Step 10: Setup SSL Certificate

CyberPanel makes SSL easy:

1. Go to CyberPanel → SSL → Manage SSL
2. Select: autoinfluencer.app
3. Click "Issue SSL"
4. Wait for the certificate to be issued
5. Enable "Force HTTPS"

**Alternative - Command Line:**

```bash
# Using CyberPanel's built-in SSL issuer
/usr/local/CyberCP/bin/python /usr/local/CyberCP/plogical/issueSSLForDomain.py --domainName autoinfluencer.app
```

## Step 11: Configure Firewall

```bash
# CyberPanel usually has firewall configured
# Ensure these ports are open:
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 8090/tcp  # CyberPanel admin
sudo ufw status
```

## Step 12: Setup Stripe Webhooks

1. Go to https://dashboard.stripe.com/webhooks
2. Click "Add endpoint"
3. Enter URL: `https://autoinfluencer.app/api/stripe/webhook`
4. Select events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
5. Copy the webhook signing secret
6. Add it to your `.env` file as `STRIPE_WEBHOOK_SECRET`
7. Restart the application: `pm2 restart auto-influencer`

## File Permissions

Ensure proper permissions for CyberPanel:

```bash
cd /home/autoinfluencer.app
chown -R autoinfluencer:autoinfluencer public_html
chmod -R 755 public_html
chmod 600 public_html/.env  # Keep .env secure
```

## Maintenance Commands

```bash
# View application logs
pm2 logs auto-influencer

# Restart application
pm2 restart auto-influencer

# Stop application
pm2 stop auto-influencer

# Update application
cd /home/autoinfluencer.app/public_html
git pull origin master
pnpm install
pnpm build
pm2 restart auto-influencer

# Check application status
pm2 status

# Monitor application
pm2 monit

# View OpenLiteSpeed logs
tail -f /usr/local/lsws/logs/error.log
tail -f /usr/local/lsws/logs/access.log
```

## Troubleshooting

### Application won't start

```bash
# Check PM2 logs
pm2 logs auto-influencer --lines 100

# Check if port 3000 is in use
sudo lsof -i :3000

# Restart the application
pm2 restart auto-influencer
```

### Database connection errors

```bash
# Test database connection
mysql -u autoinfluencer -p auto_influencer

# Check DATABASE_URL in .env file
cat /home/autoinfluencer.app/public_html/.env | grep DATABASE_URL

# Verify database exists
mysql -u root -p -e "SHOW DATABASES;"
```

### Reverse proxy not working

```bash
# Check OpenLiteSpeed rewrite rules
cat /usr/local/lsws/conf/vhosts/autoinfluencer.app/vhost.conf

# Restart OpenLiteSpeed
systemctl restart lsws

# Check OpenLiteSpeed status
systemctl status lsws
```

### SSL certificate issues

```bash
# Check SSL certificate
openssl s_client -connect autoinfluencer.app:443 -servername autoinfluencer.app

# Reissue SSL via CyberPanel
# Or use command line:
/usr/local/CyberCP/bin/python /usr/local/CyberCP/plogical/issueSSLForDomain.py --domainName autoinfluencer.app
```

### Permission denied errors

```bash
# Fix ownership
cd /home/autoinfluencer.app
chown -R autoinfluencer:autoinfluencer public_html

# Fix permissions
chmod -R 755 public_html
chmod 600 public_html/.env
```

## CyberPanel-Specific Notes

1. **File Manager**: You can use CyberPanel's File Manager to edit files if needed
2. **Database Manager**: phpMyAdmin is available at `https://your-server-ip:8090/phpmyadmin`
3. **Logs**: CyberPanel logs are in `/usr/local/CyberCP/logs/`
4. **Backups**: Use CyberPanel's backup feature to backup your site regularly
5. **DNS**: Ensure your domain's DNS A record points to your server IP

## Performance Optimization

### Enable Caching in OpenLiteSpeed

1. Go to CyberPanel → Websites → List Websites
2. Click "Manage" for autoinfluencer.app
3. Enable "LSCache" if available
4. Configure cache settings

### Optimize Node.js

```bash
# Set NODE_ENV to production
echo "NODE_ENV=production" >> /home/autoinfluencer.app/public_html/.env

# Restart application
pm2 restart auto-influencer
```

## Backup Strategy

```bash
# Create backup script
nano /root/backup-auto-influencer.sh
```

Add:

```bash
#!/bin/bash
BACKUP_DIR="/home/backups/auto-influencer"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR

# Backup database
mysqldump -u autoinfluencer -pYOUR_PASSWORD auto_influencer > $BACKUP_DIR/db_$DATE.sql

# Backup application files
tar -czf $BACKUP_DIR/files_$DATE.tar.gz /home/autoinfluencer.app/public_html

# Keep only last 7 days of backups
find $BACKUP_DIR -name "*.sql" -mtime +7 -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete

echo "Backup completed: $DATE"
```

Make executable and schedule:

```bash
chmod +x /root/backup-auto-influencer.sh

# Add to crontab (daily at 2 AM)
crontab -e
# Add: 0 2 * * * /root/backup-auto-influencer.sh
```

## Support

For CyberPanel-specific issues:
- CyberPanel Docs: https://docs.cyberpanel.net/
- CyberPanel Forum: https://community.cyberpanel.net/

For Auto Influencer issues:
- Check application logs: `pm2 logs auto-influencer`
- Contact through the application's contact form

---

**Deployment completed!** Your Auto Influencer application should now be running at https://autoinfluencer.app

