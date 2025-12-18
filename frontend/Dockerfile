FROM node:20

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./
RUN npm install

# Install Angular CLI globally
RUN npm install -g @angular/cli@20.0.3

# Copy app source
COPY . .

# Expose port 4200
EXPOSE 4200

# Start command (bind to 0.0.0.0 to be accessible from outside container)
CMD ["npm", "start", "--", "--host", "0.0.0.0"]
