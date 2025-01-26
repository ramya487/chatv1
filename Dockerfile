# nextjs multi-stage docker build

# base stage for installing packages
FROM node:latest AS base
WORKDIR /app
COPY . .
RUN npm install pnpm -g
RUN pnpm install

# development environment
FROM base AS dev
EXPOSE 3000
CMD ["pnpm", "run", "dev"]

# build stage
FROM base AS builder
RUN pnpm run build

# production environment
FROM node:latest AS prod
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
EXPOSE 3000
CMD ["pnpm", "run", "start"]