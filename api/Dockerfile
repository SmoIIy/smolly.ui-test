FROM node:24-alpine AS editor
WORKDIR /editor
COPY editor/package*.json ./
RUN npm ci
COPY editor/ ./
RUN npm run build

FROM node:24-alpine
WORKDIR /app
COPY api/package*.json ./
RUN npm ci --omit=dev
COPY api/src ./src
COPY site/smolly.config.js /site/smolly.config.js
COPY --from=editor /editor/dist ./editor
ENV EDITOR_DIR=/app/editor
EXPOSE 3000
CMD ["node", "src/index.js"]