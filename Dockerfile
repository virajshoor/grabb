# Single-service production image for grabb (Next.js App Router + Hosted /v1 API + SQLite Worker)
FROM node:24-slim AS builder

WORKDIR /app

# Copy seed database & operational scripts
COPY data/grabb.db /app/data/grabb.db
COPY scripts/reseed_corpus.mjs /app/scripts/reseed_corpus.mjs
COPY scripts/admin_user.mjs /app/scripts/admin_user.mjs

# Install and build Next.js web app
WORKDIR /app/web
COPY web/package.json web/package-lock.json* ./
RUN npm ci

COPY web/ ./

# Build-time placeholders for NEXT_PUBLIC vars; Railway injects real runtime/build vars
ARG NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
ARG NEXT_PUBLIC_SITE_URL=https://grabb-production.up.railway.app
ARG NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
ARG NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
ARG NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
ARG NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
ENV NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=${NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NEXT_PUBLIC_CLERK_SIGN_IN_URL=${NEXT_PUBLIC_CLERK_SIGN_IN_URL}
ENV NEXT_PUBLIC_CLERK_SIGN_UP_URL=${NEXT_PUBLIC_CLERK_SIGN_UP_URL}
ENV NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=${NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL}
ENV NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=${NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL}
ENV GRABB_DB_PATH=/app/data/grabb.db
ENV GRABB_SEED_DB_PATH=/app/data/grabb.db
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# ---- Production Runner ----
FROM node:24-slim AS runner

WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
ENV GRABB_DB_PATH=/data/grabb.db
ENV GRABB_SEED_DB_PATH=/app/data/grabb.db

# Bundle seed DB and operational scripts
COPY --from=builder /app/data/grabb.db /app/data/grabb.db
COPY --from=builder /app/scripts/reseed_corpus.mjs /app/scripts/reseed_corpus.mjs
COPY --from=builder /app/scripts/admin_user.mjs /app/scripts/admin_user.mjs

# Copy Next.js standalone build
COPY --from=builder /app/web/.next/standalone /app/web
COPY --from=builder /app/web/.next/static /app/web/.next/static
COPY --from=builder /app/web/public /app/web/public

WORKDIR /app/web
EXPOSE 3000

CMD ["node", "server.js"]
