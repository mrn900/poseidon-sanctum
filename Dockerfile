FROM node:20-alpine

WORKDIR /app

# Install production dependencies
COPY package.json package-lock.json* ./
RUN npm install --omit=dev

# Copy application files
COPY . .

ENV NODE_ENV=production
ENV PORT=7777
ENV POSEIDON_DATA_DIR=/app/data

EXPOSE 7777

CMD ["node", "server.js"]
