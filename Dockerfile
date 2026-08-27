# syntax=docker/dockerfile:1
FROM oven/bun:1.4.0

WORKDIR /app

# Install dependencies first for better layer caching
COPY package.json bun.lock bunfig.toml ./
RUN bun install --frozen-lockfile --production

# Copy application source
COPY . .

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

USER bun

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD bun -e "fetch('http://localhost:'+ (process.env.PORT||3000) +'/api/hello').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

# src/index.ts runs Bun.serve; NODE_ENV=production disables HMR
CMD ["bun", "src/index.ts"]
