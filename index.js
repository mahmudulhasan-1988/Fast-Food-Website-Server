const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express")
const app = express();
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require('mongodb');
const post = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://fastfood-website-server:QYdGISHZvMrTCETD@cluster0.cyvta3n.mongodb.net/?appName=Cluster0`;

// mongodb://fastfood-website-server:QYdGISHZvMrTCETD@ac-rhbubgd-shard-00-00.cyvta3n.mongodb.net:27017,ac-rhbubgd-shard-00-01.cyvta3n.mongodb.net:27017,ac-rhbubgd-shard-00-02.cyvta3n.mongodb.net:27017/?ssl=true&replicaSet=atlas-fquzjk-shard-0&authSource=admin&appName=Cluster0

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


const run = async () =>{
try {
    await client.connect();
    await client.db("admin").command({ping: 1});
    console.log("Pinged your deployment. You successfully connected to MongoDB!");


     // Get the database and collection on which to run the operation
    const database = client.db("fastFood-website-data");
    const fastFoodCollection = database.collection("fastFood");

    // Fast Food Data Collection API
    app.get("/fast-food", async (req, res) => {
        const cursor = fastFoodCollection.find();
        const result = await cursor.toArray();
        res.send(result)
    })

//     app.get("/foods", async (req, res) => {
//   const result = await foodsCollection.find().toArray();
//   res.send(result);
// });

}
finally{
    // await client.close();
}
}

run().catch(console.dir);




app.get("/", (req, res) => {
    res.send("Simple Fast Food Server is Running")
})

app.listen(post, () => {
    console.log(`Server is running on port ${post}`)
})


