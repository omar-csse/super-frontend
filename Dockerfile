FROM oven/bun:1-alpine AS development-dependencies-env

WORKDIR /app

COPY package.json bun.lock* ./
ENV NODE_TLS_REJECT_UNAUTHORIZED=0
RUN bun install --frozen-lockfile


############################

FROM oven/bun:1-alpine AS production-dependencies-env

WORKDIR /app

COPY package.json bun.lock* ./
ENV NODE_TLS_REJECT_UNAUTHORIZED=0
RUN bun install --frozen-lockfile --production


############################

FROM oven/bun:1-alpine AS build-env

WORKDIR /app

COPY --from=development-dependencies-env /app/node_modules ./node_modules
COPY . .

ENV NODE_TLS_REJECT_UNAUTHORIZED=0
RUN bun run build


############################

FROM node:20-alpine AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0
ENV NODE_TLS_REJECT_UNAUTHORIZED=0

COPY package.json bun.lock* ./
COPY --from=production-dependencies-env /app/node_modules ./node_modules
COPY --from=build-env /app/build ./build

EXPOSE 3000

CMD ["node", "./node_modules/@react-router/serve/bin.js", "./build/server/index.js"]