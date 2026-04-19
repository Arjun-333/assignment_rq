const { MongoClient } = require('mongodb');
const http = require('http');

const url = process.env.MONGO_URL || 'mongodb://localhost:27017';
const client = new MongoClient(url, { waitQueueTimeoutMS: 5000, serverSelectionTimeoutMS: 5000 });

const server = http.createServer(async (req, res) => {
  try {
    const db = client.db('testdb');
    const collection = db.collection('testcol');
    if (req.url === '/insert') {
      await collection.insertOne({ name: 'Docker', date: new Date() });
      res.end('Inserted');
    } else if (req.url === '/count') {
      const count = await collection.countDocuments();
      res.end('Count: ' + count);
    } else {
      res.end('Hello Mongo');
    }
  } catch (err) {
    res.end('Error: ' + err.message);
  }
});
server.listen(3000);
