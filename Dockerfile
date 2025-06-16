FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm config delete proxy
RUN npm config delete https-proxy
RUN npm config set fetch-retry-mintimeout 20000
RUN npm config set fetch-retry-maxtimeout 12000000
RUN npm install -g npm@10.5.2
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]