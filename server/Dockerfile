# Select a base image
FROM  node:20-alpine3.17

# Create a directory  and go to directory 
WORKDIR /app

# Copy other file to my current directory
COPY . .

# Install the dependence
RUN npm install


# Open the port for express server
EXPOSE 5000

# Run express rum in foreground
CMD ["npm", "start"]