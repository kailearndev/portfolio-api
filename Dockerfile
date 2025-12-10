# ===============================
# 1) Build Stage
# ===============================
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install


COPY . .
RUN yarn build


# ===============================
# 2) Production Stage
# ===============================
FROM node:22-alpine AS prod

WORKDIR /app

# Copy only what’s needed
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./
COPY --from=builder /app/yarn.lock ./
COPY --from=builder /app/prisma ./prisma

RUN yarn install --production

# Generate Prisma client (important)
RUN yarn prisma generate

EXPOSE 3222

# IF server is inside dist/src/server.js
CMD ["node", "dist/src/app.js"]
