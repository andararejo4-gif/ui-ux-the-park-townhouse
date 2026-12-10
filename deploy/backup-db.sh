#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/var/www/the-park-townhouse}"
BACKUP_DIR="${BACKUP_DIR:-/var/backups/the-park-townhouse}"
KEEP_DAYS="${KEEP_DAYS:-14}"
DB_FILE="$APP_DIR/data/app.db"

if [ ! -f "$DB_FILE" ]; then
  echo "Database tidak ditemukan: $DB_FILE" >&2
  exit 1
fi

if ! command -v sqlite3 >/dev/null 2>&1; then
  echo "sqlite3 belum terpasang. Jalankan: apt install sqlite3" >&2
  exit 1
fi

mkdir -p "$BACKUP_DIR"
STAMP="$(date +%F_%H%M%S)"
TARGET="$BACKUP_DIR/app-$STAMP.db"

# .backup aman dipakai saat server berjalan dan menangani WAL.
sqlite3 "$DB_FILE" ".backup '$TARGET'"
find "$BACKUP_DIR" -name 'app-*.db' -mtime +"$KEEP_DAYS" -delete

echo "Backup dibuat: $TARGET"
