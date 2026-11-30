# Multi-stage Dockerfile for Seva
# Stage 1: Build
FROM node:20.18-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY package.json package-lock.json ./
COPY shared/package.json ./shared/
COPY server/package.json ./server/
COPY web/package.json ./web/

# Install all dependencies including devDependencies for build
RUN npm ci

# Copy source trees and config files
COPY shared ./shared
COPY server ./server
COPY web ./web

# Build shared, web, and server
RUN npm run build

# Remove development dependencies
RUN npm prune --omit=dev

# Stage 2: Runtime
FROM node:20.18-alpine AS runner

WORKDIR /app

# Install curl for healthcheck
RUN apk add --no-cache curl

ENV NODE_ENV=production \
    PORT=3000 \
    STATIC_DIR=/app/web/dist

# Copy production dependencies and manifests
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/shared/package.json ./shared/package.json
COPY --from=builder /app/shared/dist ./shared/dist
COPY --from=builder /app/web/package.json ./web/package.json
COPY --from=builder /app/web/dist ./web/dist
COPY --from=builder /app/server/package.json ./server/package.json
COPY --from=builder /app/server/dist ./server/dist

EXPOSE 3000

HEALTHCHECK --interval=10s --timeout=5s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

CMD ["node", "server/dist/index.js"]
