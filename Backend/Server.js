let http = require("http");
let dotenv = require("dotenv");
dotenv.config();
const { connectdb } = require("./config/dbConfig");
const { ObjectId } = require("mongodb");
const { log } = require("console");

let server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
res.setHeader("Access-Control-Allow-Headers", "Content-Type");

if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
} 
  console.log(req.method, req.url);
  
  //  res.writeHead(200,{"content-type":"application/json"})
  let db = await connectdb();
  const cObject = db.collection("collection_one");

  if (req.url == "/" && req.method == "GET") {
    let data = await cObject.find().toArray();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  } else if (req.url == "/" && req.method == "POST") {
    let body = "";
    req.on("data", (chunck) => {
      body += chunck;
    });
    req.on("end", async () => {
      body = body.toString();
      body = JSON.parse(body);
      console.log(body);
      console.log("POST body received");

      let response = await cObject.insertOne(body);
      console.log(response);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(response));
      //   res.end("POST REQUEST")
    });
  } else if (req.method == "DELETE") {
    let id = req.url.split("/")[1];
    if (!ObjectId.isValid(id)) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ msg: "Invalid ID" }));
      return;
    }

    let response = await cObject.deleteOne({
      _id: new ObjectId(id),
    });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response));
  } else if (req.method == "PUT") {
    let id = req.url.split("/")[1];
    if (!ObjectId.isValid(id)) {
      res.writeHead(400, { "content-type": "application/json" });
      res.end(JSON.stringify({ msg: "Invalid ID" }));
      return;
    }
    let body = "";
    req.on("data", (chunck) => {
      body += chunck;
    })

req.on("end", async () => {
    body = JSON.parse(body);

    let response = await cObject.updateOne(
        { _id: new ObjectId(id) },
        { $set: body }
    );

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(response));
});


  } 
  else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ msg: "Route not found" }));
  }
});
server.listen(3000, () => {
  console.log("server is running at http://localhost:3000");
});
