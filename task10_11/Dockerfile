FROM node:20-alpine
WORKDIR /app
COPY index.js ./
HEALTHCHECK --interval=2s --timeout=2s --retries=1 CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1
EXPOSE 3000
CMD ["node", "index.js"]
