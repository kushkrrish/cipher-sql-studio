require("dotenv").config();
const express = require("express");

const cors = require("cors");
const { PORT } = require("./config/serverConfig");
const connectToMongoDB = require("./config/mongoDb.config");
const apiRoutes=require("./routes/index")
const app = express();

const corsOptions = {
  origin: "http://localhost:5173",  // your React frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}
app.use(cors(corsOptions));



app.use(express.json());
app.use('/api',apiRoutes);
app.get("/ping", (req, res) => {
    res.status(200).json({ message: "pong" });
})

async function startServer() {
    try {
        
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        })
        await connectToMongoDB();
    } catch (error) {
        console.error("Failed to start server:", error);
    }
}
startServer();