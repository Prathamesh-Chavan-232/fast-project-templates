# One image: Express API + built React client. Node 24 runs the server's TypeScript directly.
FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY client/package.json client/
COPY server/package.json server/

# Build the client
FROM base AS build
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm --filter client build

# Production deps for the server only
FROM base AS prod-deps
RUN pnpm install --frozen-lockfile --prod --filter server

FROM node:24-alpine
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=prod-deps /app/server/node_modules ./server/node_modules
COPY server ./server
COPY --from=build /app/client/dist ./client/dist
USER node
WORKDIR /app/server
EXPOSE 3000
CMD ["node", "src/index.ts"]
