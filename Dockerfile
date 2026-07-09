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

FROM oven/bun:1-alpine AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

COPY --chown=bun:bun package.json bun.lock* ./
COPY --chown=bun:bun --from=production-dependencies-env /app/node_modules ./node_modules
COPY --chown=bun:bun --from=build-env /app/build ./build

USER bun

EXPOSE 3000

CMD ["bun", "./node_modules/@react-router/serve/bin.js", "./build/server/index.js"]