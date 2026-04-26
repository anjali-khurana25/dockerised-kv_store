 #node 20 tells docker to use node version 20, alpine is a lightweight linux distribution,image size is small
FROM node:20-alpine 
#set the working directory to /app, all subsequent commands will be run in this directory
WORKDIR /app.  
#copy dependiences for docker optimization, only copy package.json and package-lock.json to the container
COPY package*.json ./ 
#install the dependiences in the container, this will create a node_modules folder in the container with all the dependiences
RUN npm install
#copy the rest of the application code to the container, this will copy all the files in the current directory to the /app directory in the container
COPY . .
#expose port 5001 to allow external access to the application, this is the port that the application will listen on for incoming requests
EXPOSE 5001
#define the command to run the application, this will start the application by running the index.js file using node
CMD ["node", "index.js"]


# this is docker layering  catching 