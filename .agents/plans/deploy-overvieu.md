# Деплой overvieu.zomb.top (СДЕЛАНО)

## Итог
`https://overvieu.zomb.top` — рабочий сайт, задеплоен на сервере `185.129.86.102`
(`vds-crbanana-3924`) в Docker, за xray + nginx. VPN (`de2.server.obhod.top`) не затронут.

## Фактическая архитектура сервера
Сервер настроен по `xray-with-selfsni` (см. `~/AGENTS.md` на сервере), НЕ по Caddy:

```
Интернет :443 ──► xray (TLS по SNI, VLESS) ──fallback──► 127.0.0.1:8080 nginx ──┬─ Host: overvieu.zomb.top ─► 127.0.0.1:8001 (контейнер overvieu-app)
                                                                                └─ Host: de2.server.obhod.top ─► /var/www/html (заглушка VPN)
Интернет :80  ──► nginx ──► 301 https + ACME webroot (/var/www/html/.well-known/acme-challenge/)
```

- Порты `:443` (xray) и `:80` (nginx) — не трогаются.
- Приложение слушает `:3000` в контейнере, наружу — только `127.0.0.1:8001`.
- Сертификаты — `acme.sh` (Let's Encrypt, ec-256), не certbot.

## Что сделано

### 1. Docker (в репозитории)
- `Dockerfile` — `oven/bun:1.4.0`, `bun install --frozen-lockfile --production`, `USER bun`,
  `HEALTHCHECK` на `/api/hello`, `CMD ["bun", "src/index.ts"]`. Билд не нужен — Bun.serve
  бандлит HTML/Tailwind в рантайме.
- `docker-compose.yml` — сервис `overvieu-app`, `restart: unless-stopped`,
  `ports: 127.0.0.1:8001:3000`, лимиты `cpus 1.0 / memory 512M`, healthcheck, ротация логов.
- `.dockerignore`.
- Запуск: `cd /root/projects/overvieu && docker compose up -d --build`.

### 2. nginx — `/etc/nginx/conf.d/overvieu.conf`
- `listen 80` для `overvieu.zomb.top`: ACME-challenge из `/var/www/html`, остальное → 301 https.
- `listen 127.0.0.1:8080` для `overvieu.zomb.top`: `proxy_pass http://127.0.0.1:8001` +
  проброс `Host`/`X-Forwarded-*` + HSTS.

### 3. Сертификат
```bash
acme.sh --issue -d overvieu.zomb.top --webroot /var/www/html --ecc --server letsencrypt
acme.sh --install-cert -d overvieu.zomb.top --ecc \
  --fullchain-file /usr/local/etc/xray/xray_cert/overvieu.crt \
  --key-file /usr/local/etc/xray/xray_cert/overvieu.key \
  --reloadcmd "chmod +r .../overvieu.key && systemctl restart xray"
```
Автопродление — существующий cron `acme.sh --cron`; reloadcmd перезапустит xray.

### 4. xray — `/usr/local/etc/xray/config.json`
В `inbounds[0].streamSettings.tlsSettings.certificates` добавлен второй элемент
(`overvieu.crt` / `overvieu.key`). `fallbacks` не менялись. `xray -test` → OK, restart.
Бэкап: `/usr/local/etc/xray/config.json.bak-2026-08-27`, `/root/nginx-backup-2026-08-27.tgz`.

## Проверка
```bash
curl -I https://overvieu.zomb.top                       # 200
curl https://overvieu.zomb.top/api/hello                # {"message":"Hello, world!",...}
echo | openssl s_client -connect overvieu.zomb.top:443 -servername overvieu.zomb.top 2>/dev/null | openssl x509 -noout -subject   # CN = overvieu.zomb.top
echo | openssl s_client -connect de2.server.obhod.top:443 -servername de2.server.obhod.top 2>/dev/null | openssl x509 -noout -subject   # CN = de2.server.obhod.top (VPN цел)
docker compose ps                                       # healthy
```

## Обновление версии
```bash
cd /root/projects/overvieu && git pull && docker compose up -d --build
```

## Откат
```bash
docker compose -f /root/projects/overvieu/docker-compose.yml down
rm /etc/nginx/conf.d/overvieu.conf && systemctl reload nginx
cp /usr/local/etc/xray/config.json.bak-2026-08-27 /usr/local/etc/xray/config.json && systemctl restart xray
acme.sh --remove -d overvieu.zomb.top --ecc
```
