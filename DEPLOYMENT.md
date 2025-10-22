# Auto Influencer - Deployment Guide for Ubuntu 24.04

This guide will help you deploy Auto Influencer on your Digital Ocean Ubuntu 24.04 server.

## Prerequisites

- Ubuntu 24.04 server with root or sudo access
- Domain name pointed to your server (e.g., autoinfluencer.app)
- At least 2GB RAM recommended

## Step 1: Initial Server Setup

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install essential tools
sudo apt install -y curl git build-essential
```

## Step 2: Install Node.js 22.x

```bash
# Install Node.js 22.x using NodeSource
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version  # Should show v22.x.x
npm --version
```

## Step 3: Install pnpm

```bash
# Install pnpm globally
npm install -g pnpm

# Verify installation
pnpm --version
```

## Step 4: Install and Configure MySQL

```bash
# Install MySQL Server
sudo apt install -y mysql-server

# Secure MySQL installation
sudo mysql_secure_installation

# Log into MySQL
sudo mysql

# Create database and user
CREATE DATABASE auto_influencer;
CREATE USER 'autoinfluencer'@'localhost' IDENTIFIED BY 'your_secure_password_here';
GRANT ALL PRIVILEGES ON auto_influencer.* TO 'autoinfluencer'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## Step 5: Clone and Setup Application

```bash
# Clone the repository
cd /var/www
sudo git clone https://github.com/VanceGC/auto-influencer.git
cd auto-influencer

# Set proper permissions
sudo chown -R $USER:$USER /var/www/auto-influencer

# Install dependencies
pnpm install
```

## Step 6: Configure Environment Variables

```bash
# Create .env file
nano .env
```

Add the following environment variables:

```env
# Database
DATABASE_URL=mysql://autoinfluencer:your_secure_password_here@localhost:3306/auto_influencer

# JWT Secret (generate a random string)
JWT_SECRET=your_jwt_secret_here_min_32_chars

# Stripe (get from https://dashboard.stripe.com/apikeys)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Stripe Price IDs (create products in Stripe Dashboard)
VITE_STRIPE_STARTER_PRICE_ID=price_...
VITE_STRIPE_CREATOR_PRICE_ID=price_...
VITE_STRIPE_PRO_PRICE_ID=price_...

# OAuth (Manus OAuth - contact Manus for these)
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://login.manus.im
VITE_APP_ID=your_app_id

# Owner Info (your user ID from Manus)
OWNER_OPEN_ID=your_open_id
OWNER_NAME=Your Name

# App Configuration
VITE_APP_TITLE=Auto Influencer
VITE_APP_LOGO=/logo.png
VITE_APP_URL=https://autoinfluencer.app

# Manus Built-in APIs (contact Manus for these)
BUILT_IN_FORGE_API_URL=https://forge.manus.im
BUILT_IN_FORGE_API_KEY=your_forge_api_key

# Ayrshare (optional - for social media posting)
AYRSHARE_API_KEY=AYRSHR-...

# Analytics (optional)
VITE_ANALYTICS_ENDPOINT=your_analytics_endpoint
VITE_ANALYTICS_WEBSITE_ID=your_website_id
```

Save and exit (Ctrl+X, Y, Enter)

## Step 7: Setup Database Schema

```bash
# Push database schema
pnpm db:push
```

## Step 8: Build the Application

```bash
# Build for production
pnpm build
```

## Step 9: Install PM2 (Process Manager)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Start the application
pm2 start npm --name "auto-influencer" -- start

# Save PM2 process list
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Follow the command it outputs

# Check status
pm2 status
pm2 logs auto-influencer
```

## Step 10: Install and Configure Nginx

```bash
# Install Nginx
sudo apt install -y nginx

# Create Nginx configuration
sudo nano /etc/nginx/sites-available/autoinfluencer.app
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name autoinfluencer.app www.autoinfluencer.app;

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
}
```

Enable the site:

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/autoinfluencer.app /etc/nginx/sites-enabled/

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

## Step 11: Install SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d autoinfluencer.app -d www.autoinfluencer.app

# Follow the prompts and provide your email

# Test auto-renewal
sudo certbot renew --dry-run
```

## Step 12: Configure Firewall

```bash
# Allow SSH, HTTP, and HTTPS
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable

# Check status
sudo ufw status
```

## Step 13: Setup Stripe Webhooks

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
5. Copy the webhook signing secret and add it to your `.env` file as `STRIPE_WEBHOOK_SECRET`

## Maintenance Commands

```bash
# View application logs
pm2 logs auto-influencer

# Restart application
pm2 restart auto-influencer

# Stop application
pm2 stop auto-influencer

# Update application
cd /var/www/auto-influencer
git pull
pnpm install
pnpm build
pm2 restart auto-influencer

# View Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# Restart Nginx
sudo systemctl restart nginx

# Check MySQL status
sudo systemctl status mysql

# Backup database
mysqldump -u autoinfluencer -p auto_influencer > backup_$(date +%Y%m%d).sql
```

## Troubleshooting

### Application won't start
```bash
# Check PM2 logs
pm2 logs auto-influencer

# Check if port 3000 is in use
sudo lsof -i :3000

# Restart the application
pm2 restart auto-influencer
```

### Database connection errors
```bash
# Check MySQL is running
sudo systemctl status mysql

# Test database connection
mysql -u autoinfluencer -p auto_influencer

# Check DATABASE_URL in .env file
```

### Nginx errors
```bash
# Test Nginx configuration
sudo nginx -t

# Check Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Restart Nginx
sudo systemctl restart nginx
```

### SSL certificate issues
```bash
# Renew certificate manually
sudo certbot renew

# Check certificate status
sudo certbot certificates
```

## Performance Optimization

### Enable Gzip Compression in Nginx

Edit `/etc/nginx/nginx.conf`:

```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
```

### Setup Log Rotation

PM2 handles log rotation automatically, but for Nginx:

```bash
# Nginx log rotation is configured by default in /etc/logrotate.d/nginx
```

## Security Best Practices

1. **Keep system updated**: `sudo apt update && sudo apt upgrade -y`
2. **Use strong passwords** for database and JWT_SECRET
3. **Enable firewall**: Only allow necessary ports
4. **Regular backups**: Backup database and .env file regularly
5. **Monitor logs**: Check PM2 and Nginx logs regularly
6. **Use environment variables**: Never commit .env to git
7. **Setup monitoring**: Consider using services like Uptime Robot or Pingdom

## Support

For issues or questions:
- Check application logs: `pm2 logs auto-influencer`
- Review Nginx logs: `sudo tail -f /var/log/nginx/error.log`
- Contact support through the application's contact form

---

**Deployment completed!** Your Auto Influencer application should now be running at https://autoinfluencer.app

