const {Pool}= require("pg");
const {POSTGRESQL_URI}=require("./serverConfig");
const pool=new Pool({
    connectionString:POSTGRESQL_URI     
})
pool.on("connect",()=>{
    console.log("Connected to PostgreSQL");
})
pool.on("error",(err)=>{
    console.error("Error connecting to PostgreSQL:",err);
})
module.exports=pool;