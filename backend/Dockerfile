# backend/Dockerfile
# Lightweight base image with Node.js
FROM node:20-slim

# Working directory inside the container
WORKDIR /app

# Copy package.json first to leverage Docker's build cache:
# as long as dependencies don't change, this layer is reused.
COPY package.json ./
RUN npm install --omit=dev

# Then copy the rest of the source code
COPY . .

# Port Express listens on
EXPOSE 3000

# Startup command
CMD ["node", "server.js"]