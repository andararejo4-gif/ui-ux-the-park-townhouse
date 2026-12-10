# Deploy The Park Townhouse ke VPS

Prasyarat: Ubuntu 24.04, domain yang sudah diarahkan ke IP VPS, akses SSH.

## 1. Pasang paket dasar

```bash
apt update
apt install -y nginx sqlite3 git ufw curl
curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
apt install -y nodejs
node -v
npm install -g pm2
```

Node 24 wajib karena `db.js` memakai `node:sqlite`.

## 2. Ambil kode dan env

```bash
mkdir -p /var/www
cd /var/www
git clone https://github.com/andararejo4-gif/ui-ux-the-park-townhouse.git the-park-townhouse
cd the-park-townhouse
cp .env.example .env
nano .env
```

Isi `ADMIN_PASSWORD` dengan password kuat. Set `COOKIE_SECURE=false` selama tes HTTP, ubah ke `true` setelah HTTPS aktif.

## 3. Jalankan aplikasi dengan PM2

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

Jalankan perintah yang dicetak `pm2 startup`, lalu `pm2 save` sekali lagi.

Aplikasi listen di `127.0.0.1:3100` (port 3000 dipakai aplikasi lain di VPS ini). Jangan jalankan lebih dari satu instance karena SQLite hanya aman untuk satu writer.

## 4. Nginx

```bash
cp deploy/nginx-the-park.conf /etc/nginx/sites-available/the-park.conf
nano /etc/nginx/sites-available/the-park.conf
ln -s /etc/nginx/sites-available/the-park.conf /etc/nginx/sites-enabled/the-park.conf
nginx -t
systemctl reload nginx
```

Ganti nilai `server_name` jika domain berubah. File ini sudah memakai `theparktownhousesukoharjo.giivepro.com`.

## 5. HTTPS

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d theparktownhousesukoharjo.giivepro.com
```

Pastikan A record `theparktownhousesukoharjo.giivepro.com` sudah mengarah ke IP VPS sebelum menjalankan Certbot. Zona `giivepro.com` memakai Cloudflare. Proxy boleh tetap aktif karena SSL mode-nya meneruskan HTTP ke origin; jika validasi gagal, set sementara Proxy status ke DNS only (awan kelabu), ulangi Certbot, lalu nyalakan proxy lagi. Certbot menambahkan blok SSL ke file Nginx otomatis. Setelah itu ubah `COOKIE_SECURE=true` di `.env` dan jalankan `pm2 restart the-park-townhouse`.

## 6. Firewall

```bash
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw enable
```

## 7. Backup harian

```bash
chmod +x deploy/backup-db.sh
crontab -e
```

Baris cron:

```cron
0 2 * * * /var/www/the-park-townhouse/deploy/backup-db.sh >> /var/log/the-park-backup.log 2>&1
```

Backup disimpan di `/var/backups/the-park-townhouse`, retensi 14 hari.

## 8. Update aplikasi

```bash
cd /var/www/the-park-townhouse
git pull
pm2 restart the-park-townhouse
```

## Alternatif systemd (pilih salah satu, jangan bersamaan dengan PM2)

```bash
pm2 delete the-park-townhouse
pm2 unstartup
cp deploy/the-park-townhouse.service /etc/systemd/system/
mkdir -p data
chown -R www-data:www-data data
systemctl daemon-reload
systemctl enable --now the-park-townhouse
systemctl status the-park-townhouse
```

## Pindahkan data lokal ke server

Hentikan aplikasi di server dulu, lalu dari komputer lokal:

```bash
scp data/app.db user@IP_VPS:/var/www/the-park-townhouse/data/
```

Kalau ingin membawa data terbaru yang sedang berjalan, buat salinan aman lewat `sqlite3 data/app.db ".backup 'app-backup.db'"`, lalu kirim file hasil backup. Jangan salin file `app.db` saat aplikasi masih menulis.
