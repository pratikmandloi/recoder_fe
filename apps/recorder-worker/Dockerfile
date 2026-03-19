FROM node:20-bookworm-slim

RUN apt-get update && apt-get install -y ffmpeg && rm -rf /var/lib/apt/lists/* || true
WORKDIR /app
COPY package.json tsconfig.base.json ./
COPY packages ./packages
COPY apps ./apps
RUN npm install

EXPOSE 80
CMD ["npm", "run", "dev", "-w", "@mrp/recorder-worker"]
