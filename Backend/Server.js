let http= require("http")
let dotenv=require("dotenv")
dotenv.config()
const { connectdb } = require("./config/dbConfig")
const {ObjectId} = require("mongodb")


let server = http.createServer(async(req,res)=>{
   res.writeHead(200,{"content-type":"application/json"})
   let db=await connectdb()
   const cObject=db.collection("collection_one")

   if(req.url=="/" && req.method=="GET"){
        let data = await cObject.find().toArray()
        res.end(JSON.stringify(data))

    } 
    else if((req.url=="/") && (req.method=="POST")){
      let body=""
      req.on("data",(chunck)=>{
         body+=chunck
      })
      req.on("end",async()=>{
         body=body.toString()
        body= JSON.parse(body)
        console.log(body);
        console.log("POST body received");
        
        let response= await cObject.insertOne(body)
      console.log(response);
      res.end(JSON.stringify(response))
      //   res.end("POST REQUEST")
      })
    }

    else if(req.method == "DELETE"){
      let id= req.url.split("/")[1]
       if (!ObjectId.isValid(id)) {
        res.end(JSON.stringify({msg: "Invalid ID"}));
        return;
    }

      let response=await cObject.deleteOne({
        _id: new ObjectId(id)
    });
    res.end(JSON.stringify(response));

    }
   else {

        res.writeHead(404, { "Content-Type": "application/json" })
        res.end(JSON.stringify({ msg: "Route not found" }))
    }
})
server.listen(3000,(()=>{
   console.log("server is running at http://localhost:3000");
   
}))