FROM node:22-alpine AS build
WORKDIR /app
COPY WebApps/shopping-web/package*.json ./
RUN npm ci
COPY WebApps/shopping-web/ ./
RUN npm run build

FROM nginx:alpine AS final
COPY --from=build /app/dist /usr/share/nginx/html
COPY WebApps/shopping-web/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
