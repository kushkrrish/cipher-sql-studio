
const { Pool } = require("pg");
const {POSTGRESQL_URI}=require("./src/config/serverConfig");
console.log("URI:", POSTGRESQL_URI);

const pool = new Pool({
  connectionString: POSTGRESQL_URI,
});

pool.connect()
  .then(() => {
    console.log("PostgreSQL connected successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.log("FAILED:", err.message);
    process.exit(1);
  });