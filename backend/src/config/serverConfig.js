const dotenv=require("dotenv");
dotenv.config();
module.exports={
    PORT:process.env.PORT,
    MONGODB_URI:process.env.MONGODB_URI,
    POSTGRESQL_URI:process.env.POSTGRESQL_URI,
    GROQ_API_KEY:process.env.GROQ_API_KEY
};