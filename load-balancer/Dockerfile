#node 18 vali base machine use hogi
FROM node:18 
#container ke andar /app folder me work karna hai
WORKDIR /app 
#current folder m copy kro 
COPY package*.json ./
#dependiences install kro
RUN npm install
#rest of the code copy kro
COPY . .
#mtlb y 5000 port pe listen krna hai    
EXPOSE 5050
#container start hoti hi index.js chle
CMD ["node" , "index.js"]
