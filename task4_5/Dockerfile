FROM node:18-alpine

WORKDIR /app

COPY index.js ./

# ARG only exists during build
ARG BUILD_MSG="Baked ARG default"
RUN echo $BUILD_MSG > /app/build_msg.txt

# ENV exists during both build and runtime
ENV MY_ENV="Baked ENV default"

EXPOSE 3000

CMD ["node", "index.js"]
