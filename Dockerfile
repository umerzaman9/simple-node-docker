# stable official Node runtime base image
FROM node:20-alpine

# metadata
LABEL maintainer="your-email@example.com"
LABEL version="1.0"
LABEL description="A simple Node.js application"

# working directory
WORKDIR /app

# Copy source code into the container
COPY src/index.js /app/index.js

# Run the Node app when the container starts
CMD ["node", "index.js"]
