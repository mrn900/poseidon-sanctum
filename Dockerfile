FROM node:20-alpine

WORKDIR /app

# Copy dependency files
COPY package.json ./

# Copy all application files
COPY . .

# Set production environment variables
ENV NODE_ENV=production
ENV PORT=7777

# Expose server port
EXPOSE 7777

# Start the continuous 24/7 Poseidon server
CMD ["node", "server.js"]
