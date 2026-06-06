# Stage 1: Build the application
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install all dependencies (including devDependencies for esbuild & typescript)
RUN npm ci

# Copy the rest of the application files
COPY . .

# Run build (Vite + esbuild for server.cjs) and lint check
RUN npm run build

# Stage 2: Production runtime environment
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy necessary files from the builder stage
COPY --from=builder /app/package.json ./
# Install only production dependencies
RUN npm install --only=production

# Copy compiled backend server and built frontend assets from the builder stage
COPY --from=builder /app/dist ./dist

# Expose port (Internal reverse-proxy routing port is 3000)
EXPOSE 3000

# Start command
CMD ["npm", "run", "start"]
