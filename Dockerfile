# ---- build the static site -------------------------------------------------
FROM node:24-alpine AS build

WORKDIR /app

# Copy manifests first so `npm ci` is cached until dependencies change.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# .dockerignore excludes .git, so the build cannot read the repo itself.
# These stamp /version.txt and /version.json; unset, they fall back to "unknown".
ARG GIT_SHA=""
ARG GIT_BRANCH=""
ARG BUILD_ID=""
ENV GIT_SHA=$GIT_SHA GIT_BRANCH=$GIT_BRANCH BUILD_ID=$BUILD_ID
ARG SITE_URL=""
ENV SITE_URL=$SITE_URL

RUN npm run build

# ---- serve it with Caddy ---------------------------------------------------
FROM caddy:2-alpine

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv

EXPOSE 80 443

# The base image's CMD already runs:
#   caddy run --config /etc/caddy/Caddyfile --adapter caddyfile
