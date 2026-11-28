
const  mongoose = require('mongoose');
const dns = require("dns");
const dotenv = require('dotenv');

dotenv.config();
// Fix DNS resolution
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const ConnectDB = async () => {
    try{
      const conn =  await mongoose.connect(process.env.MONGODB_URL);
        console.log("DB connected");
    }catch(err){
        console.log("DB connection failed");
        console.log(err);
        process.exit(1);
    }   

}


module.exports = ConnectDB;