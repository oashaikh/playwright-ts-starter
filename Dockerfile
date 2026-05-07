# syntax=docker/dockerfile:1.4
FROM mcr.microsoft.com/playwright:v1.49.0-jammy

ENV CI=1
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci || npm install

COPY . .

ENTRYPOINT ["npx", "playwright", "test"]
