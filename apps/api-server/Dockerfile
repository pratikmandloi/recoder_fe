FROM node:20-bookworm-slim

WORKDIR /app
COPY package.json tsconfig.base.json ./
COPY packages ./packages
COPY apps ./apps
RUN npm install

EXPOSE 4000
CMD ["npm", "run", "dev", "-w", "@mrp/api-server"]
