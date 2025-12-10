# 1. Base Image
FROM node:18-alpine

# 2. Work Directory
WORKDIR /app

# 3. Install Dependencies
COPY package.json .
RUN npm install

# 4. Copy Code
COPY . .

# 5. Start Command
CMD ["npm", "start"]