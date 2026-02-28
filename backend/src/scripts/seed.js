const connectToMongoDB=require("../config/mongoDb.config");

const Assignment=require("../models/assignment");
const data=require("./data.json");

async function seed(){
    try {
        await connectToMongoDB();
        await Assignment.deleteMany({});
        await Assignment.insertMany(data);
        console.log(`Seeded ${data.length} assignments successfully`);
  process.exit(0);
    } catch (error) {
        throw new Error("Failed to seed database: "+error.message);
    }
};

seed();