const {MongoClient} = require("mongodb")
let url="mongodb://127.0.0.1:27017"

const client= new MongoClient(url)

async function connectdb(){
    await client.connect()
    console.log("mongodb connection built sucessfully");
    const db=client.db("test_db")
    return db
    }
// const { connectdb } = require("./config/dbConfig");

module.exports={connectdb}

