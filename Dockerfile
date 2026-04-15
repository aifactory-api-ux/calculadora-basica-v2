# Dockerfile for Calculator Basica v2
# Serves static files using nginx

FROM nginx:alpine

# Copy index.html to default nginx location
COPY frontend/index.html /usr/share/nginx/html/index.html

# Copy frontend directory structure to web root
COPY frontend/src /usr/share/nginx/html/src
COPY frontend/styles /usr/share/nginx/html/styles

# Expose port 80 (nginx default)
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
