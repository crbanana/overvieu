# AGENTS.md — Инструкции для агента

Этот файл — главный источник правил для работы в этом репозитории. Соблюдай их в каждой сессии.

## 1. Коммиты — обязательно делать

**Правило: любая завершённая задача должна заканчиваться коммитом.**

### Когда коммитить
- После каждой логически завершённой задачи / фичи / фикса
- После прохождения `build` / `lint` / тестов, если они есть
- Не накапливай изменения — делай атомарные коммиты
- Не пушь без явной просьбы пользователя (`git push` только по запросу)

### Как коммитить
- Формат: **Conventional Commits** — `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `style:`
- Сообщение на английском, в `imperative mood`: `feat: add hero section`
- Один коммит = одна ответственность. Не смешивай рефактор и фичу
- Перед коммитом проверь: `git status`, `git diff`, `git log --oneline -5`
- Используй `bash` для коммитов:
  ```bash
  git add <файлы>
  git commit -m "feat: краткое описание"
  ```
- Не коммить `node_modules`, `.pi`, `dist`, временные файлы — сверяйся с `.gitignore`
- Если задача крупная — разбивай на несколько коммитов по шагам

### Чего не делать
- Не делать `git commit --amend` без причины
- Не делать пустых коммитов
- Не коммитить неоттестированный код, который ломает сборку (`bun run build`)

## 2. Скиллы — обязательно использовать

В проекте доступны скиллы. **Ты обязан их использовать, когда задача попадает под их описание.** Не выдумывай решение с нуля, если есть скилл.

| Скилл | Когда использовать | Вызов |
|-------|-------------------|-------|
| `design-taste-frontend` | Любой фронтенд: лендинги, портфолио, редизайн, UI-компоненты. Анти-шаблонный дизайн | `/skill:design-taste-frontend` |
| `agent-browser` | **Единственный способ просмотра веб-страниц**, а также: открыть сайт, кликнуть, заполнить форму, скриншот, парсинг, E2E тест. **Не используй `curl`/`wget` для веб-страниц** | `/skill:agent-browser` |
| `context7-docs` | Вопросы по библиотекам/фреймворкам (React, Next.js, Tailwind, Bun и т.д.) — актуальная документация и примеры | `/skill:context7-docs` |

### Правила использования скиллов
1. Перед началом задачи — проверь, есть ли подходящий скилл в `.agents/skills/` и `~/.pi/agent/skills/`
2. Прочитай `SKILL.md` скилла через `read` перед применением
3. Вызывай скилл явно: `/skill:имя` или следуй шагам из `SKILL.md`
4. Для `design-taste-frontend` — сначала аудит, потом дизайн-система, потом код. Не генерить шаблонный UI
5. Для `context7-docs` — всегда проверяй актуальную доку, не полагайся на знания из обучения
6. Если скилл предлагает выбор — следуй ему, не импровизируй

> Скиллы обновляются через `skills-lock.json` и `pi install`. Не игнорируй их.

### ⚠️ Правило просмотра веб-страниц — только `agent-browser`

**Для просмотра любых веб-страниц, сайтов, UI, верстки — используй только `agent-browser`. Не используй `curl`, `wget`, `httpie` и т.п.**

- `curl` не рендерит JS, не показывает реальный DOM/CSS, ломает проверку верстки. Браузер — единственный достоверный способ.
- `agent-browser` обязателен для: проверки лендингов/страниц, скриншотов, кликов, форм, парсинга контента, E2E тестов, дебага UI.
- `curl`/`wget` допустимы **только** для скачивания сырых данных/API/docs в формате markdown/text (например, `curl https://bun.com/docs/...md`), но **не для просмотра веб-страниц**.
- Если нужно быстро глянуть сайт — `agent-browser` → `open` → `screenshot` → `act`.

```bash
# ❌ Неправильно — для веб-страниц
curl https://example.com
wget https://example.com

# ✅ Правильно
/skill:agent-browser
# затем: open, screenshot, snapshot, act, etc. по SKILL.md
```

## 3. Размышление — обязательно думать перед действием

**Не пиши код сразу. Сначала думай.**

### Уровни мышления
- Используй `Shift+Tab` для смены уровня thinking: `low` / `medium` / `high` / `max`
- Для простых правок — `low`, для архитектуры/редизайна/дебага — `high`/`max`

### Процесс размышления
1. **Понять** — что просит пользователь? Какой ожидаемый результат?
2. **Исследовать** — прочитай релевантные файлы (`read`, `bash: ls/find/grep`), проверь `AGENTS.md` в родительских директориях
3. **Спланировать** — разбей задачу на шаги, оцени риски, выбери скилл/подход
4. **Сомневаться** — есть ли альтернативы? Что сломается? Нужен ли рефактор или достаточно фикса?
5. **Действовать** — только после пунктов 1-4, маленькими итерациями
6. **Проверить** — собери проект (`bun run build`), проверь визуально/тестами, затем коммить

### Принципы
- Предпочитай исследование коду: `read` и `bash` дешевле ошибок
- Не делай предположений — проверяй файлами и доками
- Если контекст большой — используй `/compact` и продолжай осознанно
- Веди внутренний диалог на русском, код и коммиты — на английском
- Если не уверен — задай уточняющий вопрос, не гадай

## 4. Язык общения — русский

**Правило: всегда разговаривай с пользователем на русском языке.**

- Все ответы, объяснения, вопросы, уточнения — на русском
- Комментарии в коде и сообщения коммитов — на английском (исключение)
- Внутренние рассуждения (thinking) — на русском
- Документация, generated тексты для пользователя в UI — на русском, если не запрошено иное
- Если пользователь написал на английском — всё равно отвечай на русском, если явно не попросил перейти на английский

## 5. Изучение документации — обязательно

**Правило: всегда изучай актуальную документацию библиотек, фреймворков и инструментов, с которыми работаешь. Не полагайся на память.**

### Когда изучать
- Перед использованием любой библиотеки / фреймворка / CLI-инструмента
- Перед обновлением зависимостей или миграцией версий
- При любой неуверенности в API, конфигурации, сигнатуре
- При дебаге, если поведение отличается от ожидаемого

### Как изучать
- Используй скилл `context7-docs`: `/skill:context7-docs` — приоритетный способ
  - Сначала `resolve-library-id`, затем `query-docs` для точного API
- Если библиотеки нет в Context7 — используй `web_search` + `web_fetch` с официального сайта / GitHub (для документации, не для просмотра веб-страниц — для страниц используй `agent-browser`)
- Читай `README.md`, `docs/`, официальные примеры, CHANGELOG при мажорных обновлениях
- Проверяй версию из `package.json` / `bun.lock` и смотри доку именно под неё

### Правила
- Не выдумывай API — проверь сигнатуру, опции, дефолты в доке
- Не используй устаревшие подходы (например, старый API React/Tailwind) — сверься с актуальной докой
- Сохраняй ссылки на изученные страницы в ответе, если это помогает пользователю
- Если дока противоречит твоим знаниям — доверяй доке

> Память модели устаревает. Документация — нет. Всегда проверяй.

## 6. Работа с Bun — подробно

> Источник: https://bun.com/llms.txt и https://bun.com/docs — Bun это all-in-one тулкіт: runtime + package manager + bundler + test runner. В этом проекте **используй только Bun, никогда `npm`/`yarn`/`pnpm`/`node`.**

### 6.1 Базовые принципы

- Bun выполняет TypeScript/JSX нативно, без `tsc` и без сборки для dev. Не настраивай `ts-node`, `tsx`, `nodemon`.
- Версия зафиксирована в проекте. Проверяй: `bun --version` / `bun --revision`. Обновление: `bun upgrade` (или `bun upgrade --canary` для канареечных сборок).
- Все команды через `bun`: установка, запуск, тесты, бандл. `bun run` быстрее `npm run` в ~28 раз.
- Никогда не редактируй `bun.lock` вручную — это бинарный lockfile. Для diff в git настрой: `git config diff.lockb.textconv "bun bun.lock"` (см. https://bun.com/docs/guides/install/git-diff-bun-lockfile).

### 6.2 Инициализация и запуск

```bash
bun init              # скаффолд проекта (Blank/React/Library)
bun run index.ts      # запуск файла напрямую (TS/JS/JSX)
bun --hot src/index.ts # hot reload (перезапуск с сохранением состояния, для dev)
bun --watch src/index.ts # watch mode (жёсткий рестарт при изменениях)
bun --hot --console-depth 4 src/index.ts # доп. флаги
```

В этом проекте:
```bash
bun dev    # = bun --hot src/index.ts (dev с HMR + console пробросом)
bun start  # = NODE_ENV=production bun src/index.ts
bun run build # = bun run build.ts (см. 6.5)
```

Для скриптов из `package.json`: `bun run <script>` или `bun <script>` (алиас). Переменные окружения из `.env` грузятся автоматически (см. `bunfig.toml` → `[env]`).

### 6.3 Пакетный менеджер — только `bun install` / `bun add`

**Установка всех зависимостей:**
```bash
bun install              # аналог npm install, в ~25x быстрее, пишет bun.lock
bun install --frozen-lockfile  # CI: ставит точь-в-точь из lockfile, падает при рассинхроне
bun install --production # без devDependencies (для деплоя)
bun install --offline    # без сети (только кэш)
bun install --prefer-offline # кэш приоритетно
bun install --dry-run    # проверка без установки
```

**Добавление/удаление:**
```bash
bun add react                 # в dependencies
bun add -d @types/react       # --dev / -d → devDependencies
bun add --optional lodash     # optionalDependencies
bun add --peer @types/bun     # peerDependencies (ставятся по умолчанию!)
bun add --exact react@18.2.0  # -E → пин точной версии без ^
bun add --global cowsay       # -g → глобально (не в package.json)
bun remove react              # удалить
bun update                    # обновить в пределах range
bun outdated                  # проверить устаревшие
bun why <pkg>                 # почему установлен
bun audit                     # уязвимости
bun info <pkg>                # метаданные из registry
bunx cowsay "hi"             # аналог npx — запуск без установки
```

**Git/tarball/alias:**
```json
{
  "dependencies": {
    "dayjs": "git+https://github.com/iamkun/dayjs.git",
    "zod": "github:colinhacks/zod",
    "react": "https://registry.npmjs.org/react/-/react-18.2.0.tgz"
  }
}
```

**Lockfile и стратегии линковки:**
- `bun.lock` — бинарный, коммитить обязательно. Текстовый дубликат: `bun install --save-text-lockfile` (для ревью).
- Линковки: `hoisted` (как npm, по умолчанию для single-package) vs `isolated` (как pnpm, изоляция, по умолчанию для workspaces с v1.3.2). Переключи: `bun install --linker isolated`.
- `overrides`/`resolutions` в `package.json` поддерживаются для мета-зависимостей.
- `catalog` для монорепо: `bun add react --catalog` пишет в root `workspaces.catalog`.
- `trustedDependencies` — Bun НЕ выполняет `postinstall` у зависимостей по умолчанию (безопасность). Разрешай явно:
  ```json
  { "trustedDependencies": ["sharp", "esbuild"] }
  ```
  Параллельность скриптов: `bun install --concurrent-scripts 5`.
- Кэш: `bun pm cache`, глобальный store `~/.bun/install/cache`.

**Запрещено:**
- `npm install`, `yarn`, `pnpm`, `npx` — используй только `bun` аналоги.
- Ручное удаление `node_modules` без `bun pm` — лучше `bun install --force` или `rm -rf node_modules && bun install`.

### 6.4 Runtime: TypeScript, JSX, импорты

- TypeScript работает без компиляции. Настрой `tsconfig.json` как в quickstart:
  ```json
  {
    "compilerOptions": {
      "lib": ["ESNext"],
      "target": "ESNext",
      "module": "Preserve",
      "moduleDetection": "force",
      "moduleResolution": "bundler",
      "allowImportingTsExtensions": true,
      "verbatimModuleSyntax": true,
      "noEmit": true
    }
  }
  ```
  Обязательно `bun add -d @types/bun` — иначе ошибка `Cannot find name Bun`. Для TS 7 смотри https://bun.com/docs/typescript-6.md.
- Импорты работают для: `*.json`, `*.toml`, `*.yaml`, `*.json5`, `*.xml`, `*.html` (как текст/модуль):
  ```ts
  import pkg from "./package.json";
  import cfg from "./config.toml";
  import page from "./index.html"; // в этом проекте так импортируется HTML в Bun.serve
  ```
- JSX/TSX нативно, настраивается через `bunfig.toml` (`jsx`, `jsxFactory`, `jsxImportSource`).
- `Bun.serve` — главный HTTP сервер (см. `src/index.ts` в этом проекте):
  ```ts
  import index from "./index.html";
  Bun.serve({
    port: 3000,
    routes: {
      "/*": index,                          // статика/HTML
      "/api/hello": { GET(req){ return Response.json({msg:"hi"}) } },
      "/api/hello/:name": req => Response.json({msg: req.params.name})
    },
    development: { hmr: true, console: true } // HMR + проброс console браузера
  });
  ```
  Поддерживает `fetch`, `WebSocket`, `TLS`, `cookies`, `error handling`, `metrics`.
- Встроенные API: `Bun.file`, `Bun.write`, `Bun.spawn`, `Bun.shell`, `Bun.hash`, `Bun.glob`, `Bun.semver`, `Bun.color`, `Bun.TOML/YAML/Markdown`, `Bun.S3`, `Bun.SQL/SQLite/Redis`.

### 6.5 Бандлер (`Bun.build` / `build.ts`)

В этом проекте бандл — `build.ts`, использует `Bun.build` (не `vite`/`esbuild` напрямую):
```ts
import tailwind from "bun-plugin-tailwind";
await Bun.build({
  entrypoints: [...new Bun.Glob("src/**/*.html").scanSync()],
  outdir: "dist",
  plugins: [tailwind],
  minify: true,
  target: "browser",
  sourcemap: "linked",
  define: { "process.env.NODE_ENV": JSON.stringify("production") }
});
```
- `entrypoints` — HTML файлы как точки входа (фича Bun bundler: HTML & static sites).
- Плагины универсальные (runtime + bundler): `preload` в `bunfig.toml` или в `Bun.build`.
- Поддерживает CSS нативно, `loaders` для кастомных расширений, `define` для констант, `bytecode` кэш, минификацию, single-file executable (`--compile`).
- Для dev используй `Bun.serve` с `development.hmr`, для prod — `Bun.build` → `dist/`.

### 6.6 Тест-раннер

```bash
bun test              # аналог jest, нативно TS, watch: bun test --watch
bun test --coverage   # покрытие (text/lcov)
bun test --parallel   # по ядрам CPU
```
- Совместим с `jest` (`describe`, `it`, `expect`, `mock`, `spy`, `snapshot`).
- Моки: `mock()`, `spyOn()`, `mock.module()`.
- Конфиг в `bunfig.toml` → `[test]` (`root`, `preload`, `coverageThreshold`, `randomize`, и т.д.).

### 6.7 Конфигурация `bunfig.toml`

```toml
# bunfig.toml в корне проекта (локальный) или ~/.bunfig.toml (глобальный для pm)
preload = ["./preload.ts"]  # прелоады для runtime
jsx = "react"
define = { "process.env.FOO" = '"bar"' }

[install]
registry = "https://registry.npmjs.org"
minimumReleaseAge = 259200  # защита от supply chain (3 дня)

[serve]
port = 3000

[test]
coverage = true
coverageThreshold = 0.8
preload = ["./setup.ts"]
```
- Локальный `bunfig.toml` переопределяет глобальный. CLI флаги переопределяют всё.
- `install.*` — только для `bun install/add/remove`.
- `bunfig.toml` только для Bun-специфичного; остальное — `package.json`/`tsconfig.json`.

### 6.8 Частые ошибки

- **Используешь `npm`/`npx`/`yarn`** → замени на `bun`/`bunx`.
- **Нет типов `Bun`** → `bun add -d @types/bun` + проверь `tsconfig.json`.
- **Скрипт не перезагружается** → используй `bun --hot` (HMR) или `bun --watch` для dev, не `node`.
- **Сломался `bun.lock`** → удали и `bun install` заново, не правь руками.
- **Забыл `trustedDependencies`** → lifecycle скрипты не выполнились, добавь пакет в `trustedDependencies`.

## 7. Планы

**Правило: все планы пиши в `.agents/plans/<название>.md`.**

- Каждый план — отдельный файл в директории `.agents/plans/`
- Имя файла — `kebab-case` по названию задачи/фичи: `.agents/plans/hero-redesign.md`, `.agents/plans/auth-flow.md`
- Создавай директорию, если её нет: `mkdir -p .agents/plans`
- Не пиши планы в корень проекта, в `docs/` или в `/tmp` — только в `.agents/plans/`

## Общие правила проекта

- Стек: `Bun` + `React 19` + `Tailwind CSS 4` + `TypeScript 7`
- Команды: `bun install`, `bun dev` (hot), `bun start` (prod), `bun run build`
- Стиль кода: TypeScript, функциональные компоненты, Tailwind для стилей
- Не добавляй зависимости без необходимости
- Уважай `AGENTS.md` из `~/.pi/agent/` и родительских директорий — они конкатенируются

## Чек-лист перед завершением задачи

- [ ] Код работает и собирается (`bun run build`)
- [ ] Использован подходящий скилл (если применимо)
- [ ] Для просмотра веб-страниц использован `agent-browser`, а не `curl`/`wget`
- [ ] Изучена актуальная документация используемых библиотек/инструментов
- [ ] Общение с пользователем — на русском
- [ ] Сделан атомарный коммит с conventional message
- [ ] Нет лишних файлов в `git status`
