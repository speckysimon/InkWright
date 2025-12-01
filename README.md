# InkWright

InkWright is an AI-assisted writing and editing platform built as a Turborepo monorepo with Next.js (web) and NestJS (API) apps.

## Prerequisites
- Node.js 20+
- [pnpm](https://pnpm.io/) (repo is pinned via `packageManager` in `package.json`)

## Install dependencies
```bash
pnpm install
```

## Run locally
The root scripts are wired through Turbo to start each app concurrently:

```bash
pnpm dev
```

- `apps/web` → Next.js dev server on [http://localhost:3000](http://localhost:3000)
- `apps/api` → NestJS server on [http://localhost:4000](http://localhost:4000)

To run an individual app:
- Web only: `pnpm --filter web dev`
- API only: `pnpm --filter api dev`

## Build for production
```bash
pnpm build
```

- Web artifacts land in `apps/web/.next`
- API artifacts land in `apps/api/dist`

Use `pnpm --filter <app> build` to build a single target.

## Deploy to DigitalOcean Droplet with PM2

### 1. Provision a Droplet
- Create an Ubuntu 24.04 Droplet (Basic, $6/mo works for dev/staging).
- Add your SSH key during creation.
- Note the droplet IP address.

### 2. Initial server setup
SSH into the droplet and install dependencies:
```bash
ssh root@YOUR_DROPLET_IP

# Install Node.js 20 via NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Enable pnpm
corepack enable

# Install PM2 globally
npm install -g pm2

# Create app user (optional but recommended)
adduser --disabled-password --gecos "" inkwright
usermod -aG sudo inkwright
su - inkwright
```

### 3. Deploy the app
```bash
# Clone repo
git clone https://github.com/YOUR_USERNAME/InkWright.git
cd InkWright

# Install dependencies and build
pnpm install
pnpm build

# Start services with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup  # Follow the printed command to enable auto-start on reboot
```

### 4. Configure firewall
```bash
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP (for nginx reverse proxy)
sudo ufw allow 443   # HTTPS
sudo ufw enable
```

### 5. Set up nginx reverse proxy (optional)
Install nginx and configure it to proxy requests to your apps:
```bash
sudo apt install -y nginx
sudo nano /etc/nginx/sites-available/inkwright
```

Example config:
```nginx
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

    location /api {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/inkwright /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 6. Update and redeploy
```bash
cd ~/InkWright
git pull
pnpm install
pnpm build
pm2 restart all
```

### PM2 useful commands
- `pm2 list` — show running processes
- `pm2 logs` — tail all logs
- `pm2 logs api` — tail API logs only
- `pm2 restart all` — restart all apps
- `pm2 stop all` — stop all apps
- `pm2 delete all` — remove all apps from PM2
