FROM node:18
WORKDIR /app

# Installer dépendances
COPY package*.json ./
RUN npm install

# Copier le code backend
COPY . .

EXPOSE 3000
CMD ["npm", "start"]
