# План деплоя overvieu.zomb.top

## 0. Контекст и ограничения
- Сервер: 185.129.86.102, домен `overvieu.zomb.top` уже резолвится на него (dig NOERROR 600s).
- Стек проекта: Bun + React 19 + Tailwind 4, запуск `bun src/index.ts` (Bun.serve на 3000, `/*` → index.html). Прод-билд `dist/` не используется в рантайме — всё через Bun.
- На сервере уже заняты 80/443: `chat-caddy` (caddy:2-alpine) + `chat-app` (complex-services-chat) на сети `complex-services-chat_web`. Caddy — единственный публичный entrypoint, делает `reverse_proxy app:3000` для `chat.complex-services.ru`. Прямой `ports` у app нет, только `expose 3000`.
- Цель: задеплоить overvieu на `https://overvieu.zomb.top` без ломания `chat.complex-services.ru`, с TLS (Caddy автоматом), healthcheck, рестарт-политикой.

## 1. Разведка (факты)
- Caddyfile: `/srv/complex-services-chat/Caddyfile` — 3 строки, один хост. Монтируется RO в `chat-caddy`.
- Compose: `/srv/complex-services-chat/docker-compose.yml` — name `complex-services-chat`, 2 сервиса (app, caddy), volumes `caddy_data/_config` хранят сертификаты.
- Dockerfile overvieu идентичен chat-app (oven/bun:1, `bun install --frozen-lockfile`, `COPY .`, `CMD ["bun","src/index.ts"]`) — можно переиспользовать.
- Порт 3000 внутри сети свободен по имени сервиса; конфликт только если публиковать на хост.

## 2. Варианты (выбор)
**A) Отдельный compose в /srv/overvieu + shared network** — изолированно, деплой overvieu не трогает chat. Caddy остаётся один, но его Caddyfile расширяется. *Выбран.*
**B) Добавить сервис overvieu в существующий compose** — проще, но любой `docker compose down` для chat потянет overvieu, смешивание .env.
**C) Отдельный Caddy** — невозможно, 80/443 уже заняты.

## 3. Выбранное решение — Архитектура
```
/srv/overvieu/                 # новый проект деплоя (копия overvieu + Caddyfile фрагмент)
  docker-compose.yml           # сервис overvieu-app (build: /root/projects/overvieu) + зависимость от external network
  .env                         # NODE_ENV=production, PORT=3000
/srv/complex-services-chat/Caddyfile  # расширить до 2 хостов:
  chat.complex-services.ru { reverse_proxy app:3000 }
  overvieu.zomb.top { reverse_proxy overvieu-app:3000 }
```
- Сеть: `complex-services-chat_web` external, оба app видят caddy по имени.
- TLS: Caddy сам выпустит Let's Encrypt для overvieu.zomb.top (требует что домен резолвится — уже да).
- Хелсчек: скопировать `HEALTHCHECK CMD bun -e "fetch('http://localhost:3000/api/health')"` — но у overvieu нет `/api/health`, есть `/api/hello` — адаптировать на `/api/hello` или добавить `/api/health` в `src/index.ts`.

## 4. Шаги деплоя (по порядку, без даунтайма chat)
1. **Подготовить src/index.ts** — добавить `GET /api/health → {ok:true}` (если нет), выставить `port: 3000` и `hostname: "0.0.0.0"` явно.
2. **Собрать локально** — `bun run build` проверка, `git status` чист.
3. **Создать /srv/overvieu/** — `mkdir -p`, скопировать `Dockerfile` (или симлинк на проект), создать `docker-compose.yml`:
   ```yaml
   name: overvieu
   services:
     overvieu-app:
       build: /root/projects/overvieu
       container_name: overvieu-app
       restart: unless-stopped
       expose: ["3000"]
       networks: [web]
       environment: [NODE_ENV=production]
   networks:
     web:
       external: true
       name: complex-services-chat_web
   ```
4. **Обновить Caddyfile** — атомарно дописать второй блок, `caddy fmt` + `docker exec chat-caddy caddy reload --config /etc/caddy/Caddyfile` (без рестарта, zero-downtime). Бэкап `Caddyfile.bak`.
5. **Билд и запуск** — `docker compose -f /srv/overvieu/docker-compose.yml up -d --build` (или `docker compose up -d` из /srv/overvieu). Дождаться `healthy`.
6. **Проверка** — `curl -H "Host: overvieu.zomb.top" http://localhost` → 200, `curl https://overvieu.zomb.top/api/health` → {ok:true}, `docker logs overvieu-app --tail 50`, `docker exec chat-caddy caddy list` certs.
7. **Наблюдение** — 5 мин `docker ps`, `ss -tlnp`, логи Caddy на 80/443.

## 5. Риски и митигация
- **Caddy не выпустит сертификат** — домен уже резолвится, но если LE rate-limit: проверить `docker logs chat-caddy`, откатить Caddyfile.bak + reload.
- **Порт 3000 конфликт имён** — сервисы в одной сети резолвятся по имени контейнера (`app` vs `overvieu-app`) — конфликта нет.
- **Healthcheck падает** — использовать существующий `/api/hello` как хелс, не требовать новый.
- **Сломали chat** — Caddy reload валидирует конфиг до применения; при ошибке — `caddy fmt` локально + `docker exec chat-caddy caddy reload` вернёт ошибку без даунтайма. Бэкап позволяет `cp Caddyfile.bak Caddyfile && reload`.
- **Диск/кэш Bun** — `bun install --frozen-lockfile` кэшируется слоем, повторный билд быстрый.

## 6. Откат
```bash
docker compose -f /srv/overvieu/docker-compose.yml down
cp /srv/complex-services-chat/Caddyfile.bak /srv/complex-services-chat/Caddyfile
docker exec chat-caddy caddy reload --config /etc/caddy/Caddyfile
```

## 7. Чек-лист готовности
- [ ] `src/index.ts` имеет `/api/health` и `hostname: "0.0.0.0"`
- [ ] `bun run build` зелёный
- [ ] `/srv/overvieu/docker-compose.yml` создан, сеть external
- [ ] `Caddyfile` расширен, `caddy fmt` пройден
- [ ] `docker compose up -d --build` → `healthy`
- [ ] `https://overvieu.zomb.top` 200 + TLS, `chat.complex-services.ru` не деградировал
- [ ] Логи без ошибок 5 мин

## 8. Следующий шаг после апрува
Выполнить шаги 1-7 в этой последовательности, затем показать `curl` и скриншот `agent-browser` на `https://overvieu.zomb.top`.
