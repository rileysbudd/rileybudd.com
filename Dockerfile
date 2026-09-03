# ---- build the static site -------------------------------------------------
FROM node:24-alpine AS build

WORKDIR /app

# Copy manifests first so `npm ci` is cached until dependencies change.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---- serve it with Caddy ---------------------------------------------------
FROM caddy:2-alpine

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv

EXPOSE 80 443

# The base image's CMD already runs:
#   caddy run --config /etc/caddy/Caddyfile --adapter caddyfile
