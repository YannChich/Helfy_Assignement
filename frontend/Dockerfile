# frontend/Dockerfile
# Lightweight web server to serve the static HTML client
FROM nginx:alpine

# Copy our static files into nginx's default web root
COPY index.html /usr/share/nginx/html/index.html

# nginx serves on port 80 by default
EXPOSE 80