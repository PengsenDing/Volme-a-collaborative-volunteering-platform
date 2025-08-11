# Use a base Node.js image
FROM node:18.20.3

# Set the working directory inside the container
WORKDIR /app

# Copy the rest of the application code to the container
COPY . .

# Install npm packages
RUN npm install --legacy-peer-deps

#ENV DATABASE_URI="mongodb+srv://xufanlu:h8CdxdMonhXSjUyl@cluster0.5seecg6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
#ENV ACCESS_TOKEN_SECRET=c4bc9dfb5eb2fe71496d14a1b93d261aa6d9d7cc3727f927b822e0c362a227901a9a5a4bcf41760c2acd52ed284f0195cee8b6ce56467e81b6bc3bbb0b12bfdb
#ENV REFRESH_TOKEN_SECRET=fada5167e55f6061e7a6bf04bf
#ENV ENVIRONMENT=sandbox
#ENV CLIENT_ID=AbeIMuvo2F_oTF3jl2qsdywXQH2q8BtbEo-hnbg0jxO3zAYOShGLPxso5xGFO_4L7JYcQkA19jLd25tq
#ENV CLIENT_SECRET=EDkpwvs9mbibmsE6d7tLGodgsE8sMRtAibcX3Gqn6g06EDHpu_aUyHB4GvhBnIrU4C0vtd2kTk8TigAu

# Expose the port that the server will listen on
EXPOSE 3500

# Start the Express server
CMD ["npm", "start"]