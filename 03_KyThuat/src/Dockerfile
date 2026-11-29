# Đóng gói app "Kề Bên": bản web (Expo) + API (Node.js) chạy chung một máy chủ.
# Build:  docker build -t keben 03_KyThuat/src
# Chạy:   docker run -p 10000:10000 -e AUTH_SECRET=... -e DEMO_MODE=true -e SITE_PASSWORD=... keben

# ---- Bước 1: build bản web của app ----
FROM node:24-slim AS web
WORKDIR /app/mobile
COPY mobile/package.json mobile/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY mobile/ ./
RUN npx expo export --platform web --output-dir dist

# ---- Bước 2: máy chủ chạy thật ----
FROM node:24-slim
ENV NODE_ENV=production \
    PORT=10000 \
    DB_PATH=/app/data/app.db \
    WEB_DIR=/app/web
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY server/src ./src
COPY --from=web /app/mobile/dist /app/web
RUN mkdir -p /app/data && chown -R node:node /app
USER node
EXPOSE 10000
HEALTHCHECK --interval=30s --timeout=5s CMD node -e "fetch('http://localhost:'+process.env.PORT+'/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "src/index.ts"]
