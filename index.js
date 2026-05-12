// // -------------------------------Start: 50_1 ---------------------------------------
// // (1)create .gitignore file and write inside: node_modules and .env
// // (3)st
// const express = require('express');
// const app = express();
// // (4)
// const cors = require('cors');
// const port = process.env.PORT || 5000;

// // (5)st
// app.use(cors());
// app.use(express.json());
// // (5)en then go to mongodb account:(for show account: clusters>Connect>Drivers>)(for create new account:Database & network access>+ADD NEW DATABASE USER>create Password authentication: wire user as your project and set password by clicking Autogenerate Secure Password>Add Built In Role:Atlas admin>Add User>clusters>Connect>Drivers>3. Add your connection string into your application code: set username and password)

// // (6)st user and password
// // simpleCrudUser
// // AmIGGzeNNJA79Dvu

// // mongodb+srv://simpleCrudUser:AmIGGzeNNJA79Dvu@cluster0.wenolut.mongodb.net/?appName=Cluster0
// // mongodb+srv://<db_username>:<db_password>@cluster0.wenolut.mongodb.net/?appName=Cluster0
// // (6)en then clusters>Connect>Drivers>3. Add your connection string into your application code>View full code sample and then (start: 50_2) 

// app.get('/', (req, res) =>{
//     res.send('Simple CRUD server is serving');
// })

// app.listen(port, () => {
//     console.log(`Simple CRUD server is running on port ${port}`);
// })
// // (3)en then in cmd command: nodemon index.js and then check in browser: http://localhost:5000/
// // CRUD
// // C= Create/Post
// // R= Read/get
// // U= Update/Put/Patch
// // D= Delete
// // ---------------------End:50_1-(1) to () --------------------------------
// // -------------------------------Start: 50_2 ---------------------------------------
// const express = require('express');
// const app = express();
// const cors = require('cors');
// // (1)import from Add your connection string into your application code
// const { MongoClient, ServerApiVersion } = require('mongodb');//connection string from mongodb
// const port = process.env.PORT || 5000;


// app.use(cors());
// app.use(express.json());

// // (2)import from Add your connection string into your application code
// // const uri = "mongodb+srv://<db_username>:<db_password>@cluster0.wenolut.mongodb.net/?appName=Cluster0";//connection string from mongodb

// // (3)
// const uri = `mongodb+srv://simpleCrudUser:AmIGGzeNNJA79Dvu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;//connection string from mongodb


// // simpleCrudUser
// // AmIGGzeNNJA79Dvu

// // mongodb+srv://simpleCrudUser:AmIGGzeNNJA79Dvu@cluster0.wenolut.mongodb.net/?appName=Cluster0
// // mongodb+srv://<db_username>:<db_password>@cluster0.wenolut.mongodb.net/?appName=Cluster0

// // (4)st import from Add your connection string into your application code
// // Create a MongoClient with a MongoClientOptions object to set the Stable API version
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });
// // (4)en

// // (5)st import from Add your connection string into your application
// // async function run() {
// const run = async () => {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     // Ensures that the client will close when you finish/error
//     // await client.close();
//   }
// }
// run().catch(console.dir);
// // (5)en then run in command: npm i mongodb and then nodemon index.js then create next.js project file named simple-crud-client after that install heroui and gravityui and start 50_3

// app.get('/', (req, res) =>{
//     res.send('Simple CRUD server is serving');
// })

// app.listen(port, () => {
//     console.log(`Simple CRUD server is running on port ${port}`);
// })

// // ---------------------End:50_2-(1) to () --------------------------------
// // -------------------------------Start: 50_3 ---------------------------------------
// const express = require('express');
// const app = express();
// const cors = require('cors');

// const { MongoClient, ServerApiVersion } = require('mongodb');//connection string from mongodb
// const port = process.env.PORT || 5000;


// app.use(cors());
// app.use(express.json());


// const uri = `mongodb+srv://simpleCrudUser:AmIGGzeNNJA79Dvu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;//connection string from mongodb

// // -----------------------------
// // for qurbani-hat
// // const uri = `mongodb+srv://mithu00781_db_user:mithu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;

// // mongodb+srv://<db_username>:<db_password>@cluster0.wenolut.mongodb.net/?appName=Cluster0
// // ------------------------------

// // Create a MongoClient with a MongoClientOptions object to set the Stable API version
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// const run = async () => {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();
//     // (3)st
//     const db = client.db('simpleCrud');
//     const userCollection = db.collection('users');
    
//     // ------------------------------------------
//     // const db = client.db('qurbani-hat');
//     // const userCollection = db.collection('user');
//     // const userCollection = db.collection('session');
//     // const userCollection = db.collection('account');
//     // -----------------------------------------------

//     app.get('/users', async(req, res) =>{
//         const cursor = userCollection.find();
//         const result = await cursor.toArray();
//         res.send(result);
//     })
//     // (3)en then check in browser: http://localhost:5000/users and then (start: 50_4) go to simple-crud-client and create data.js file creating lib folder in app folder 
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     // Ensures that the client will close when you finish/error
//     // await client.close();
//   }
// }
// run().catch(console.dir);


// app.get('/', (req, res) =>{
//     res.send('Simple CRUD server is serving');
// })

// app.listen(port, () => {
//     console.log(`Simple CRUD server is running on port ${port}`);
// })
// // ---------------------End:50_3-(1) to () --------------------------------

// // -------------------------------Start: 50_5 ---------------------------------------
// const express = require('express');
// const app = express();
// const cors = require('cors');

// const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');//connection string from mongodb
// const port = process.env.PORT || 5000;


// app.use(cors());
// app.use(express.json());


// const uri = `mongodb+srv://simpleCrudUser:AmIGGzeNNJA79Dvu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;//connection string from mongodb

// // -----------------------------
// // for qurbani-hat
// // const uri = `mongodb+srv://mithu00781_db_user:mithu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;

// // mongodb+srv://<db_username>:<db_password>@cluster0.wenolut.mongodb.net/?appName=Cluster0
// // ------------------------------
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// const run = async () => {
//   try {
    
//     await client.connect();
    
//     const db = client.db('simpleCrud');
//     const userCollection = db.collection('users');
    
//     // ------------------------------------------
//     // const db = client.db('qurbani-hat');
//     // const userCollection = db.collection('user');
//     // const userCollection = db.collection('session');
//     // const userCollection = db.collection('account');
//     // -----------------------------------------------

//     app.get('/users', async(req, res) =>{
//         const cursor = userCollection.find();
//         const result = await cursor.toArray();
//         res.send(result);
//     })
    
//     // (7)st
//     app.get('/users/:id', async(req, res) =>{
//         // (10)st commit
//         const id = req.params.id;
//         // (11)st
//         const query ={
//             _id: new ObjectId(id)
//         }
//         const user = await userCollection.findOne(query)
//         // (11)en
//         console.log('user id', id);
//         // (10)en
        
       
//         // (8)
//         // console.log(req);
//         // (9)
//         // console.log(req.params);
//         // res.send('Get user by id')
//         // (12) then check in browser and then go simple-crud-client;s  data.js file
//         res.send(user);
//     })
//     // (7)en

//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
    
//     // await client.close();
//   }
// }
// run().catch(console.dir);


// app.get('/', (req, res) =>{
//     res.send('Simple CRUD server is serving');
// })

// app.listen(port, () => {
//     console.log(`Simple CRUD server is running on port ${port}`);
// })
// // ---------------------End:50_5-(1) to () --------------------------------
// // -------------------------------Start: 50_6 ---------------------------------------
// const express = require('express');
// const app = express();
// const cors = require('cors');

// const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');//connection string from mongodb
// const port = process.env.PORT || 5000;


// app.use(cors());
// app.use(express.json());


// const uri = `mongodb+srv://simpleCrudUser:AmIGGzeNNJA79Dvu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;//connection string from mongodb

// // -----------------------------
// // for qurbani-hat
// // const uri = `mongodb+srv://mithu00781_db_user:mithu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;

// // mongodb+srv://<db_username>:<db_password>@cluster0.wenolut.mongodb.net/?appName=Cluster0
// // ------------------------------
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// const run = async () => {
//   try {
    
//     await client.connect();
    
//     const db = client.db('simpleCrud');
//     const userCollection = db.collection('users');
    
//     // ------------------------------------------
//     // const db = client.db('qurbani-hat');
//     // const userCollection = db.collection('user');
//     // const userCollection = db.collection('session');
//     // const userCollection = db.collection('account');
//     // -----------------------------------------------

//     app.get('/users', async(req, res) =>{
//         const cursor = userCollection.find();
//         const result = await cursor.toArray();
//         res.send(result);
//     })
    
//     app.get('/users/:id', async(req, res) =>{
//         const id = req.params.id;        
//         const query ={
//             _id: new ObjectId(id)
//         }
//         const user = await userCollection.findOne(query)        
//         console.log('user id', id);        
//         res.send(user);
//     })
//     // (1)st
//     app.delete('/users/:id', async(req, res) =>{
//         const id = req.params.id;
//         const query = {
//             _id: new ObjectId(id)
//         }
//         const result = await userCollection.deleteOne(query)
//         res.send(result);
//     })
//     // (1)en then add three more data in mongodb using AI. then go to UsersTable.jsx file of  simple-crud-client

//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
    
//     // await client.close();
//   }
// }
// run().catch(console.dir);


// app.get('/', (req, res) =>{
//     res.send('Simple CRUD server is serving');
// })

// app.listen(port, () => {
//     console.log(`Simple CRUD server is running on port ${port}`);
// })
// // ---------------------End:50_6-(1) to () --------------------------------
// // -------------------------------Start: 50_8 ---------------------------------------
// const express = require('express');
// const app = express();
// const cors = require('cors');

// const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');//connection string from mongodb
// const port = process.env.PORT || 5000;


// app.use(cors());
// app.use(express.json());


// const uri = `mongodb+srv://simpleCrudUser:AmIGGzeNNJA79Dvu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;//connection string from mongodb

// // -----------------------------
// // for qurbani-hat
// // const uri = `mongodb+srv://mithu00781_db_user:mithu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;

// // mongodb+srv://<db_username>:<db_password>@cluster0.wenolut.mongodb.net/?appName=Cluster0
// // ------------------------------
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// const run = async () => {
//   try {
    
//     await client.connect();
    
//     const db = client.db('simpleCrud');
//     const userCollection = db.collection('users');
    
//     // ------------------------------------------
//     // const db = client.db('qurbani-hat');
//     // const userCollection = db.collection('user');
//     // const userCollection = db.collection('session');
//     // const userCollection = db.collection('account');
//     // -----------------------------------------------

//     app.get('/users', async(req, res) =>{
//         const cursor = userCollection.find();
//         const result = await cursor.toArray();
//         res.send(result);
//     })
    
//     app.get('/users/:id', async(req, res) =>{
//         const id = req.params.id;        
//         const query ={
//             _id: new ObjectId(id)
//         }
//         const user = await userCollection.findOne(query)        
//         console.log('user id', id);        
//         res.send(user);
//     })

//     // (1)st
//     app.post('/users', async(req, res) =>{
//       const newUser = req.body;
//       // (7) then go to page.jsx in users folder in simple-crud-client
//       console.log('user to be inserted', newUser);
      
//       const result = await userCollection.insertOne(newUser);
//       res.send(result);
//     })
//     // (1)en then go to action.js file in simple-crud-client
    
//     app.delete('/users/:id', async(req, res) =>{
//         const id = req.params.id;
//         const query = {
//             _id: new ObjectId(id)
//         }
//         const result = await userCollection.deleteOne(query)
//         res.send(result);
//     })
    

//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
    
//     // await client.close();
//   }
// }
// run().catch(console.dir);


// app.get('/', (req, res) =>{
//     res.send('Simple CRUD server is serving');
// })

// app.listen(port, () => {
//     console.log(`Simple CRUD server is running on port ${port}`);
// })
// // ---------------------End:50_8-(1) to () --------------------------------
// -------------------------------Start: 50_10 ---------------------------------------
const express = require('express');
const app = express();
const cors = require('cors');

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');//connection string from mongodb
const port = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://simpleCrudUser:AmIGGzeNNJA79Dvu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;//connection string from mongodb

// -----------------------------
// for qurbani-hat
// const uri = `mongodb+srv://mithu00781_db_user:mithu@cluster0.wenolut.mongodb.net/?appName=Cluster0`;

// mongodb+srv://<db_username>:<db_password>@cluster0.wenolut.mongodb.net/?appName=Cluster0
// ------------------------------
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const run = async () => {
  try {
    
    await client.connect();
    
    const db = client.db('simpleCrud');
    const userCollection = db.collection('users');
    
    // ------------------------------------------
    // const db = client.db('qurbani-hat');
    // const userCollection = db.collection('user');
    // const userCollection = db.collection('session');
    // const userCollection = db.collection('account');
    // -----------------------------------------------

    app.get('/users', async(req, res) =>{
        const cursor = userCollection.find();
        const result = await cursor.toArray();
        res.send(result);
    })
    
    app.get('/users/:id', async(req, res) =>{
        const id = req.params.id;        
        const query ={
            _id: new ObjectId(id)
        }
        const user = await userCollection.findOne(query)        
        console.log('user id', id);        
        res.send(user);
    })

    
    app.post('/users', async(req, res) =>{
      const newUser = req.body;
      
      console.log('user to be inserted', newUser);
      
      const result = await userCollection.insertOne(newUser);
      res.send(result);
    })
    
    // (4)st
        app.patch('/users/:id', async(req, res) =>{
          const id = req.params.id;
          // (6)st
          const filter = {
            _id: new ObjectId(id)
          }
          const modifiedUser = req.body;

          const updatedDocument = {
            $set: {
              name: modifiedUser.name,
              email: modifiedUser.email,
              role: modifiedUser.role
            }
          }
          const result = await userCollection.updateOne(filter, updatedDocument);
          res.send(result);
          // (6)en then go to actions.js file in lib folder in simple-crud-client
        })
    // (4)en then go to page.jsx file in edit folder in simple-crud-client

    
    app.delete('/users/:id', async(req, res) =>{
        const id = req.params.id;
        const query = {
            _id: new ObjectId(id)
        }
        const result = await userCollection.deleteOne(query)
        res.send(result);
    })
    

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req, res) =>{
    res.send('Simple CRUD server is serving');
})

app.listen(port, () => {
    console.log(`Simple CRUD server is running on port ${port}`);
})
// ---------------------End:50_10-(1) to () --------------------------------
