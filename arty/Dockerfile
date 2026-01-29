FROM node:20-alpine

WORKDIR /app

# Installer les dépendances (cache Docker)
COPY package*.json ./
RUN npm ci || npm install

# Copier le reste du projet
COPY . .

EXPOSE 3000

# Dev server Nuxt accessible depuis la machine hôte
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3000"]
