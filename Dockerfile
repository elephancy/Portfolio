FROM node:24-bookworm-slim AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM dependencies AS build
ENV NEXT_TELEMETRY_DISABLED=1
ARG NEXT_PUBLIC_UMAMI_WEBSITE_ID
ARG NEXT_PUBLIC_UMAMI_SCRIPT_SRC=/telemetry/script.js
ARG NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN
ARG NEXT_PUBLIC_SENTRY_LOADER_URL
COPY . .
RUN npm run build

FROM node:24-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000
COPY --from=build /app/.next/standalone ./
USER 1000:1000
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s CMD ["node", "-e", "fetch('http://127.0.0.1:3000/', { signal: AbortSignal.timeout(3000) }).then(response => { process.exitCode = response.ok ? 0 : 1; }).catch(() => { process.exitCode = 1; });"]
CMD ["node", "server.js"]
