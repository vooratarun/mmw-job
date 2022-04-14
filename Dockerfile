FROM node:10

# Test

# Create app directory
RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app

# Install app dependencies
# A wildcard is used to ensure both package.json AND package-lock.json are copied
# where available (npm@5+)

COPY package*.json ./

RUN npm install

# If you are building your code for production
# RUN npm install --only=production

# Bundle app source
COPY . /usr/src/app
#RUN rm /etc/localtime && cp /usr/share/zoneinfo/Asia/Kolkata /etc/localtime
# Set Environment variables
EXPOSE 3000
CMD [ "npm", "run", "production"]
