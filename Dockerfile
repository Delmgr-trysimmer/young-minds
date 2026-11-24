# Stage 1: Builder
FROM node:24-trixie-slim AS builder
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install all dependencies (including devDependencies for build)
RUN npm ci --ignore-scripts

# Copy source code
COPY . .

# Set build-time environment variables
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Build the application
RUN npm run build

# Stage 2: Runner (Distroless)
FROM gcr.io/distroless/nodejs24-debian13:nonroot AS runner
WORKDIR /app

# Set production environment variables
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Copy necessary files from builder
# Using standalone output, copy the .next/standalone directory
# Distroless runs as nonroot user (UID 65532) by default, so we use that UID
COPY --from=builder --chown=65532:65532 /app/.next/standalone ./
COPY --from=builder --chown=65532:65532 /app/.next/static ./.next/static
COPY --from=builder --chown=65532:65532 /app/public ./public

# Expose port
EXPOSE 3000

# Start the application
# Distroless images use the nodejs binary directly
CMD ["server.js"]

