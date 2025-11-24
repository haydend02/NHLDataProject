const express = require('express');
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();
const PORT = 3001;
const MONGO_URI = "mongodb://localhost:27017/";
const DB_NAME = "mydatabase";
const COLLECTION = "players";

let db, collection;
app.use(cors());

MongoClient.connect(MONGO_URI, {useUnifiedTopology : true})
    .then(client => {
        db = client.db(DB_NAME);
        collection = db.collection(COLLECTION);
        console.log("Connected to MongoDB");
    })
    .catch(err => console.error(err));

app.get("/users", async (req, res) => {
    try {
        const users = await collection.find({}).toArray();
        res.json(users); 
    } catch (err) {
        res.status(500).json({error: "Failed to fetch users" });
    }
});

app.get("/users/:id", async (req, res)=> {
    try {
        const user = await collection.findOne({_id: new ObjectId(req.params.id)});
        if(!user){
            return res.status(404).json({error: "User not found"})
        }
        res.json(user);
    } catch (err) {
        res.status(500).json({error: "Failed to fetch user"});
    }
});

app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });