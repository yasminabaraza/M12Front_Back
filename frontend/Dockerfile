# frontend/Dockerfile
FROM node:24

WORKDIR /app

# Instalar dependencias primero
COPY package*.json ./
RUN npm install

# Copiar el resto del proyecto
COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]