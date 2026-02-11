import { Pool } from "pg";

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "movierentaldb",
  password: "Yogibear1", // change to your password
  port: 5432
});

export default pool;
