FROM node:20-alpine

# Install build tools
RUN apk add --no-cache build-base python3

WORKDIR /app

# Copy package files first for caching
COPY package.json package-lock.json ./
RUN npm install

# Copy the rest of the app
COPY . ./

EXPOSE 5173

# Start Vite dev server accessible from host
CMD ["npm", "run", "dev"]