
FROM node:22-slim AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
ENV PORT=3000
ENV DATABASE_URL='postgresql://neondb_owner:npg_hzHjY9xVcN0L@ep-cool-morning-ah7ua6a1-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
EXPOSE 3000

# Start server
CMD ["npm", "run","dev"]
