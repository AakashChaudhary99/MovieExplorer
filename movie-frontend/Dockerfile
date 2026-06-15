FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ARG VITE_BACKEND_URL

# Build the React/Vite app
RUN npm run build

# Step 2: Serve stage
FROM nginx:stable-alpine

# Copy built static files from build stage to Nginx default html folder
COPY --from=build /app/dist /usr/share/nginx/html

# Copy our custom Nginx config for client-side routing support
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 for traffic
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
