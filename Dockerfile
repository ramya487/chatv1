FROM node:latest

WORKDIR /app

COPY . .

RUN npm install pnpm -g
RUN pnpm install

EXPOSE 8000

CMD ["pnpm", "run", "dev"]