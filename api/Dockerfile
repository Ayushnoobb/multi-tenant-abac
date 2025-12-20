FROM node:20-alpine

WORKDIR /usr/src/app

# Copy root package files
COPY package*.json tsconfig*.json ./

# Copy workspace package files
COPY api/package.json ./api/
COPY idp/package.json ./idp/
COPY shared/package.json ./shared/

# Install dependencies
RUN npm install

# Copy source code
COPY . .

EXPOSE 3002

CMD ["npm", "run", "dev:api"]
