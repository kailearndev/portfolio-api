FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY prisma ./prisma
COPY src ./src
COPY tsconfig*.json ./
COPY prisma.config.ts ./
COPY .env .env

RUN yarn prisma:generate
RUN yarn build


FROM node:22-alpine AS production
WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --production --frozen-lockfile

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/generated ./generated
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/prisma.config.ts ./   

CMD ["node", "dist/src/app.js"]
