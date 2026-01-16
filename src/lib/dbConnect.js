const { MongoClient, ServerApiVersion } = require('mongodb');
const uri =process.env.NEXT_MONGO_URI;
const dbName = process.env.NEXT_MONGODB_NAME;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
export const  dbConnect = async (collectionName) => {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();
    // console.log("Connected to MongoDB");  
    const db = client.db(dbName);
    return db.collection(collectionName);
  } catch (e) {
    console.error(e);
  }
};      