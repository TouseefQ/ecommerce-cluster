# 1. Base Image: Use a lightweight Node.js image
FROM node:18-alpine

# 2. Work Directory
WORKDIR /app

# 3. Install Dependencies
# Copy package.json first to leverage Docker caching
COPY package.json .
RUN npm install

# 4. Copy Code
COPY . .

# 5. Expose Port (Matches the one in index.js)
EXPOSE 4000

# 6. Start Command
CMD ["node", "index.js"]