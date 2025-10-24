import pkg from "pg";
import { config } from "./config.js";

const { Pool } = pkg;

const pool = new Pool({
  host: config.DB_HOST,
  port: config.DB_PORT,
  database: config.DB_NAME,
  user: config.DB_USER,
  password: config.DB_PASSWORD,
});

export default pool;
