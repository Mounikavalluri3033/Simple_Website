
# Use Nginx base image
FROM nginx:alpine

# Copy HTML file
COPY index.html /usr/share/nginx/html/

# Copy CSS file
COPY style.css /usr/share/nginx/html/

# Copy JavaScript file
COPY script.js /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
