import mongoose from "mongoose";



const Connection = async (username, password) => {
  const URL = `mongodb://${username}:${password}@ac-ukd7vmr-shard-00-00.q91my1k.mongodb.net:27017,ac-ukd7vmr-shard-00-01.q91my1k.mongodb.net:27017,ac-ukd7vmr-shard-00-02.q91my1k.mongodb.net:27017/?ssl=true&replicaSet=atlas-nbbk24-shard-0&authSource=admin&retryWrites=true&w=majority&appName=blog-app`;
  try{

    await mongoose.connect(URL, {useNewUrlParser: true});
    console.log("Database connected successfully");
  } catch (error) {
    console.log("Error while connecting with database", error);
  }
}


export default Connection;