# Use a base Node.js image
FROM node:18.20.3

# Set the working directory inside the container
WORKDIR /app

# Copy the rest of the application code to the container
COPY . .

# Install npm packages
RUN npm install --legacy-peer-deps

# Expose the port that the server will listen on
EXPOSE 3500

# Start the Express server
CMD ["npm", "start"]
