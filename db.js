const dotenv = require("dotenv");
dotenv.config();
const {MongoClient} = require("mongodb");  
const client = new MongoClient(process.env.CONNECTION_STRING);

async function start(){
    await client.connect();
    console.log("MongoDB connected");
    module.exports = client.db("MySocialApp");
    const app = require("./app");
    app.listen(process.env.PORT, () => {
        console.log(`Server running on http://localhost:${process.env.PORT}`);
    });
}


start();