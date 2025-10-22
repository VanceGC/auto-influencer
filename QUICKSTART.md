# Auto Influencer - Quick Start Guide

## TL;DR - Deploy in 15 Minutes

This is a condensed version of the deployment guide. For detailed instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md).

### 1. Install Dependencies (5 minutes)

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 22.x
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs mysql-server nginx certbot python3-certbot-nginx

# Install pnpm and PM2
npm install -g pnpm pm2
```

### 2. Setup MySQL (2 minutes)

```bash
sudo mysql
```

```sql
CREATE DATABASE auto_influencer;
CREATE USER 'autoinfluencer'@'localhost' IDENTIFIED BY 'CHANGE_THIS_PASSWORD';
GRANT ALL PRIVILEGES ON auto_influencer.* TO 'autoinfluencer'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 3. Clone and Configure (3 minutes)

```bash
# Clone repository
cd /var/www
sudo git clone https://github.com/VanceGC/auto-influencer.git
cd auto-influencer
sudo chown -R $USER:$USER /var/www/auto-influencer

# Install dependencies
pnpm install

# Create .env file
nano .env
```

**Minimum required .env variables:**

```env
DATABASE_URL=mysql://autoinfluencer:CHANGE_THIS_PASSWORD@localhost:3306/auto_influencer
JWT_SECRET=your_random_32_char_secret_here
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
VITE_APP_URL=https://autoinfluencer.app
VITE_APP_TITLE=Auto Influencer
VITE_APP_LOGO=/logo.png
```

### 4. Build and Start (2 minutes)

```bash
# Setup database
pnpm db:push

# Build application
pnpm build

# Start with PM2
pm2 start npm --name "auto-influencer" -- start
pm2 save
pm2 startup  # Run the command it outputs
```

### 5. Configure Nginx (3 minutes)

```bash
# Create Nginx config
sudo nano /etc/nginx/sites-available/autoinfluencer.app
```

Paste this:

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
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable and start:

```bash
sudo ln -s /etc/nginx/sites-available/autoinfluencer.app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Setup SSL
sudo certbot --nginx -d autoinfluencer.app -d www.autoinfluencer.app

# Enable firewall
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### 6. Done! 🎉

Visit https://autoinfluencer.app

## Common Commands

```bash
# View logs
pm2 logs auto-influencer

# Restart app
pm2 restart auto-influencer

# Update app
cd /var/www/auto-influencer
git pull
pnpm install
pnpm build
pm2 restart auto-influencer
```

## Need Help?

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed troubleshooting and configuration options.

