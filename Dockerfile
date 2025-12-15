FROM node:20-slim

WORKDIR /app

COPY package.json /app
COPY native.ts /app

RUN npm install

CMD ["npm", "start"]