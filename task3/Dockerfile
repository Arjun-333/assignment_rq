FROM node:18-alpine

WORKDIR /app

COPY index.js ./

# Add build argument
ARG BUILD_MSG="No build msg"

# Pass value during build and save to file to be used by the app
RUN echo $BUILD_MSG > /app/build_msg.txt

EXPOSE 3000

CMD ["node", "index.js"]
