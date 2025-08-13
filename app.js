const { MongoClient } = require("mongodb");

const URL = "mongodb://localhost:27017";

const client = new MongoClient(URL);

async function run() {
  try {
    await client.connect();
    console.log("connected to Database");
    const db = client.db("helloDatabase");
    const collection = db.collection("users");

    await collection.insertOne(
      {
        name: "mohamed",
        age: 23,
      },
      (error) => {
        if (error) {
          console.log("Unable to insert Data");
        }
      }
    );

    await collection.insertOne(
      {
        name: "mohamed",
        age: 23,
      },
      (error) => {
        if (error) {
          console.log("Unable to insert Data");
        }
      }
    );
    await collection.insertMany(
      [
        {
          name: "islam",
          age: 27,
        },
        {
          name: "adel",
          age: 27,
        },
        {
          name: "reem",
          age: 27,
        },
        {
          name: "tasneem",
          age: 27,
        },
        {
          name: "zaki",
          age: 27,
        },
        {
          name: "shika",
          age: 31,
        },
        {
          name: "mahmoud",
          age: 31,
        },
        {
          name: "esraa",
          age: 31,
        },
        {
          name: "moza",
          age: 31,
        },
        {
          name: "ali",
          age: 31,
        },
      ],
      (error, data) => {
        if (error) {
          console.log("Unable to insert data");
        }
      }
    );

    const users = await collection.find({ age: 27 }).toArray();
    console.log(users);

    const users2 = await collection.find({ age: 27 }).limit(3).toArray();
    console.log(users2);

    const users3 = await collection.find({}).limit(4).toArray();
    const idsToUpdate = users3.map((doc) => doc._id);
    await collection.updateMany(
      { _id: { $in: idsToUpdate } },
      { $inc: { age: 1 } }
    );

    await collection.updateMany(
      { _id: { $in: idsToUpdate } },
      { $set: { name: "nabil" } }
    );

    await collection
      .updateMany(
        {},
        {
          $inc: { age: 10 },
        }
      )
      .catch((error) => {
        console.log(error);
      });

    await collection
      .deleteMany({ age: 41 })
      .then((data1) => {
        console.log(data1.deletedCount);
      })
      .catch((error) => {
        console.log(error);
      });
  } catch (error) {
    console.log(error);
  }
}

run();
