import { pool } from "../config/db";

const createIdeaTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS idea (
      id SERIAL PRIMARY KEY,
      idea VARCHAR(280) NOT NULL,
      votes INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  try {
    await pool.query(query);
    console.log("Idea table created successfully");
  } catch (error) {
    console.error("Error creating Idea table:", error);
  }
};
export default createIdeaTable;
