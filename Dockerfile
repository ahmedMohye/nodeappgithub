FROM node:24.8.0

WORKDIR /app

COPY package*.json ./

# Default NODE_ENV = production إذا لم يُمرر
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}

RUN echo "NODE_ENV=${NODE_ENV}" \
 && if [ "$NODE_ENV" = "production" ]; then \
      npm install --only=production; \
    else \
      npm install; \
    fi

COPY . .

EXPOSE 4000

CMD ["npm", "run", "start-dev"]


